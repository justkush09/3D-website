import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Helper to build frame URLs — handles extracted local PNG frame folders & Cloudinary fallback
 */
export function getFrameURL(folder, frameIndex) {
  const paddedIndex = String(frameIndex + 1).padStart(3, '0');
  if (folder.startsWith('frames') || folder.includes('/')) {
    return `/${folder}/ezgif-frame-${paddedIndex}.png`;
  }
  return `https://res.cloudinary.com/demo/image/upload/f_auto,q_auto/v1/${folder}/frame_${paddedIndex}.jpg`;
}

/**
 * Shared High-Performance Canvas Scrub Engine (Pass 2)
 */
export function initCanvasScrub({
  cloudFolder,
  canvasId,
  totalFrames = 300,
  pinDistance = '+=1800px',
  textRevealAt = 0.85,
  autoStartPreload = true,
  onProgress = null,
  onFirstFrameReady = null
}) {
  const canvas = typeof canvasId === 'string' ? document.getElementById(canvasId) : canvasId;
  if (!canvas) {
    console.warn(`[initCanvasScrub] Canvas element #${canvasId} not found.`);
    return null;
  }

  const ctx = canvas.getContext('2d');
  const images = new Array(totalFrames).fill(null);
  const isMobile = window.innerWidth < 768;

  let loadedCount = 0;
  let hasTriggeredFirstFrame = false;
  let currentFrameIndex = 0;
  let targetFrameIndex = 0;
  let lastRenderedFrameIndex = -1;
  let rafId = null;
  let scrollDirection = 1; // 1 = down, -1 = up
  let isPreloadingStarted = false;

  const activeDownloads = new Set();
  const downloadQueue = [];
  const maxConcurrent = isMobile ? 6 : 12;
  const maxCacheWindow = isMobile ? 90 : 300; // Bounded memory window

  // Fast O(1) nearest ready image lookup (max 5 frames offset to prevent visual freezing)
  function getNearestLoadedImage(targetIndex) {
    if (images[targetIndex] && images[targetIndex].complete && images[targetIndex].naturalWidth > 0) {
      return images[targetIndex];
    }
    
    // Check immediate backward/forward offsets
    for (let offset = 1; offset <= 5; offset++) {
      const prev = targetIndex - offset * scrollDirection;
      if (prev >= 0 && prev < totalFrames && images[prev] && images[prev].complete && images[prev].naturalWidth > 0) {
        return images[prev];
      }
      const alt = targetIndex + offset * scrollDirection;
      if (alt >= 0 && alt < totalFrames && images[alt] && images[alt].complete && images[alt].naturalWidth > 0) {
        return images[alt];
      }
    }

    // Full search fallback if fast offset search misses
    for (let offset = 6; offset < totalFrames; offset++) {
      const prev = targetIndex - offset;
      if (prev >= 0 && images[prev] && images[prev].complete && images[prev].naturalWidth > 0) {
        return images[prev];
      }
      const next = targetIndex + offset;
      if (next < totalFrames && images[next] && images[next].complete && images[next].naturalWidth > 0) {
        return images[next];
      }
    }
    return null;
  }

  // Canvas resolution: DPR 1.0 on mobile for zero GPU lag; DPR 2.0 on desktop
  function resizeCanvas() {
    const parent = canvas.parentElement || document.body;
    const cssWidth = parent.clientWidth || window.innerWidth;
    const cssHeight = parent.clientHeight || window.innerHeight;
    
    const dpr = isMobile ? 1.0 : Math.min(window.devicePixelRatio || 1, 2.0);

    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);
    canvas.style.width = `${cssWidth}px`;
    canvas.style.height = `${cssHeight}px`;

    renderFrame(currentFrameIndex, true);
  }

  // Zero-latency rAF Render Loop
  function renderFrame(index, force = false) {
    currentFrameIndex = Math.min(totalFrames - 1, Math.max(0, index));
    if (!force && currentFrameIndex === lastRenderedFrameIndex) return;

    const img = getNearestLoadedImage(currentFrameIndex);
    if (!img || img.naturalWidth === 0) return;

    const dpr = isMobile ? 1.0 : Math.min(window.devicePixelRatio || 1, 2.0);
    const cssWidth = canvas.width / dpr;
    const cssHeight = canvas.height / dpr;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, cssWidth, cssHeight);

    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;
    const scale = Math.max(cssWidth / imgWidth, cssHeight / imgHeight);
    const x = (cssWidth - imgWidth * scale) / 2;
    const y = (cssHeight - imgHeight * scale) / 2;

    ctx.drawImage(img, x, y, imgWidth * scale, imgHeight * scale);
    ctx.restore();

    lastRenderedFrameIndex = currentFrameIndex;
  }

  function scheduleRender() {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      renderFrame(targetFrameIndex);
    });
  }

  // Bounded Mobile Memory Eviction
  function evictDistantFrames() {
    if (!isMobile) return;
    const loadedIndices = [];
    for (let i = 0; i < totalFrames; i++) {
      if (images[i]) loadedIndices.push(i);
    }
    if (loadedIndices.length <= maxCacheWindow) return;

    loadedIndices.sort((a, b) => Math.abs(b - currentFrameIndex) - Math.abs(a - currentFrameIndex));
    
    const toRemove = loadedIndices.length - maxCacheWindow;
    for (let i = 0; i < toRemove; i++) {
      const idx = loadedIndices[i];
      // Always retain Frame 0 as anchor
      if (idx !== 0 && Math.abs(idx - currentFrameIndex) > 40) {
        images[idx].src = '';
        images[idx] = null;
      }
    }
  }

  // Fast Frame Fetcher
  function fetchFrame(index, callback) {
    if (images[index] || activeDownloads.has(index)) {
      if (callback) callback();
      return;
    }
    activeDownloads.add(index);

    const img = new Image();
    img.src = getFrameURL(cloudFolder, index);

    const onComplete = () => {
      images[index] = img;
      loadedCount++;
      activeDownloads.delete(index);

      if (onProgress) {
        onProgress(loadedCount / totalFrames, loadedCount, totalFrames);
      }

      if (index === 0 && !hasTriggeredFirstFrame) {
        hasTriggeredFirstFrame = true;
        if (onFirstFrameReady) onFirstFrameReady();
        renderFrame(0, true);
      }

      if (index === targetFrameIndex) {
        scheduleRender();
      }

      evictDistantFrames();
      if (callback) callback();
      processQueue();
    };

    if (img.complete && img.naturalWidth > 0) {
      onComplete();
    } else {
      img.onload = () => {
        if (img.decode) {
          img.decode().then(onComplete).catch(onComplete);
        } else {
          onComplete();
        }
      };

      img.onerror = () => {
        const fallbackCanvas = document.createElement('canvas');
        fallbackCanvas.width = 1280;
        fallbackCanvas.height = 720;
        const fctx = fallbackCanvas.getContext('2d');
        fctx.fillStyle = '#1e1c19';
        fctx.fillRect(0, 0, 1280, 720);
        fctx.fillStyle = '#C9A96E';
        fctx.font = '24px "Playfair Display", Georgia, serif';
        fctx.fillText(`Frame ${index + 1}`, 100, 100);

        const fallbackImg = new Image();
        fallbackImg.src = fallbackCanvas.toDataURL();
        images[index] = fallbackImg;
        loadedCount++;
        activeDownloads.delete(index);
        if (callback) callback();
        processQueue();
      };
    }
  }

  // Priority Queue Processor with 30-Frame Directional Lookahead
  function processQueue() {
    if (!isPreloadingStarted || downloadQueue.length === 0) return;

    // Dynamically score remaining frames:
    // Frames ahead in scrollDirection within +30 get highest priority (lowest score)
    downloadQueue.sort((a, b) => {
      const diffA = (a - targetFrameIndex) * scrollDirection;
      const diffB = (b - targetFrameIndex) * scrollDirection;

      const scoreA = (diffA >= 0 && diffA <= 30) ? diffA : (diffA > 30 ? diffA + 100 : Math.abs(diffA) + 200);
      const scoreB = (diffB >= 0 && diffB <= 30) ? diffB : (diffB > 30 ? diffB + 100 : Math.abs(diffB) + 200);

      return scoreA - scoreB;
    });

    while (activeDownloads.size < maxConcurrent && downloadQueue.length > 0) {
      const nextIdx = downloadQueue.shift();
      if (!images[nextIdx] && !activeDownloads.has(nextIdx)) {
        fetchFrame(nextIdx);
      }
    }
  }

  // Preloader Manager
  function startPreloading() {
    if (isPreloadingStarted) return;
    isPreloadingStarted = true;

    // Populate queue with frames 1..totalFrames - 1
    for (let i = 1; i < totalFrames; i++) {
      if (!images[i]) downloadQueue.push(i);
    }
    processQueue();
  }

  // Fast First Paint: Fetch Frame 0 first ONLY
  fetchFrame(0, () => {
    if (autoStartPreload) {
      // Start background preloader 100ms after Frame 0 renders
      setTimeout(startPreloading, 100);
    }
  });

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  const triggerContainer = canvas.closest('section') || canvas.parentElement;

  // Mobile scrub = 0.2 for smooth touch interpolation; Desktop = true for direct feel
  const scrubSetting = isMobile ? 0.2 : true;

  const trigger = ScrollTrigger.create({
    trigger: triggerContainer,
    pin: true,
    scrub: scrubSetting,
    start: 'top top',
    end: pinDistance,
    onUpdate: (self) => {
      const progress = self.progress;
      const newFrameIndex = Math.min(totalFrames - 1, Math.max(0, Math.floor(progress * (totalFrames - 1))));

      if (!isPreloadingStarted && (progress > 0 || self.isActive)) {
        startPreloading();
      }

      if (newFrameIndex !== currentFrameIndex) {
        scrollDirection = newFrameIndex > currentFrameIndex ? 1 : -1;
        targetFrameIndex = newFrameIndex;
        scheduleRender();
        processQueue(); // Reprioritize queue based on current frame and scroll direction
      }

      const isRevealed = progress >= textRevealAt;
      const revealEvent = new CustomEvent('revealText', {
        detail: { progress, revealed: isRevealed, cloudFolder }
      });
      canvas.dispatchEvent(revealEvent);
      triggerContainer.dispatchEvent(revealEvent);
    }
  });

  return {
    trigger,
    images,
    renderFrame,
    resizeCanvas,
    startPreloading
  };
}
