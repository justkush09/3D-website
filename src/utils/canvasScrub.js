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
 * Shared High-Performance Canvas Scrub Function
 */
export function initCanvasScrub({
  cloudFolder,
  canvasId,
  totalFrames = 300,
  pinDistance = '+=1800px',
  textRevealAt = 0.85,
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
  let scrollDirection = 1;

  const activeDownloads = new Set();
  const downloadQueue = [];
  const maxConcurrent = isMobile ? 8 : 16; // Fast concurrent preloading queue
  const maxCacheWindow = isMobile ? 120 : 300; // Sliding memory window

  // Get nearest loaded image if target frame is still downloading
  function getNearestLoadedImage(targetIndex) {
    if (images[targetIndex] && images[targetIndex].complete && images[targetIndex].naturalWidth > 0) {
      return images[targetIndex];
    }
    // Search backward first, then forward
    for (let offset = 1; offset < totalFrames; offset++) {
      const prev = targetIndex - offset * scrollDirection;
      if (prev >= 0 && prev < totalFrames && images[prev] && images[prev].complete && images[prev].naturalWidth > 0) {
        return images[prev];
      }
      const alt = targetIndex + offset * scrollDirection;
      if (alt >= 0 && alt < totalFrames && images[alt] && images[alt].complete && images[alt].naturalWidth > 0) {
        return images[alt];
      }
    }
    return null;
  }

  // Canvas sizing with devicePixelRatio handling
  function resizeCanvas() {
    const parent = canvas.parentElement || document.body;
    const cssWidth = parent.clientWidth || window.innerWidth;
    const cssHeight = parent.clientHeight || window.innerHeight;
    
    const maxDPR = isMobile ? 1.5 : 2.0;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDPR);

    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);
    canvas.style.width = `${cssWidth}px`;
    canvas.style.height = `${cssHeight}px`;

    renderFrame(currentFrameIndex, true);
  }

  // Optimized Render Frame with rAF deduplication
  function renderFrame(index, force = false) {
    currentFrameIndex = Math.min(totalFrames - 1, Math.max(0, index));
    if (!force && currentFrameIndex === lastRenderedFrameIndex) return;

    const img = getNearestLoadedImage(currentFrameIndex);
    if (!img || img.naturalWidth === 0) return;

    const maxDPR = isMobile ? 1.5 : 2.0;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDPR);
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

  // Memory Eviction Strategy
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
      if (idx !== 0 && Math.abs(idx - currentFrameIndex) > 40) {
        images[idx].src = '';
        images[idx] = null;
      }
    }
  }

  // Fast Frame Fetcher with immediate assignment & async decode
  function fetchFrame(index) {
    if (images[index] || activeDownloads.has(index)) return;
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
        processQueue();
      };
    }
  }

  // Priority Queue Processor
  function processQueue() {
    if (downloadQueue.length === 0) return;

    // Sort queue by proximity to targetFrameIndex in direction of scroll
    downloadQueue.sort((a, b) => {
      const distA = (a - targetFrameIndex) * scrollDirection;
      const distB = (b - targetFrameIndex) * scrollDirection;
      const scoreA = distA >= 0 ? distA : Math.abs(distA) * 2;
      const scoreB = distB >= 0 ? distB : Math.abs(distB) * 2;
      return scoreA - scoreB;
    });

    while (activeDownloads.size < maxConcurrent && downloadQueue.length > 0) {
      const nextIdx = downloadQueue.shift();
      if (!images[nextIdx] && !activeDownloads.has(nextIdx)) {
        fetchFrame(nextIdx);
      }
    }
  }

  function initPreloadQueue() {
    // 1. Immediately fetch Frame 0 for Fast First Paint
    fetchFrame(0);

    // 2. Enqueue remaining frames
    for (let i = 1; i < totalFrames; i++) {
      downloadQueue.push(i);
    }
    processQueue();
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  initPreloadQueue();

  const triggerContainer = canvas.closest('section') || canvas.parentElement;

  const trigger = ScrollTrigger.create({
    trigger: triggerContainer,
    pin: true,
    scrub: true,
    start: 'top top',
    end: pinDistance,
    onUpdate: (self) => {
      const progress = self.progress;
      const newFrameIndex = Math.min(totalFrames - 1, Math.max(0, Math.floor(progress * (totalFrames - 1))));

      if (newFrameIndex !== currentFrameIndex) {
        scrollDirection = newFrameIndex > currentFrameIndex ? 1 : -1;
        targetFrameIndex = newFrameIndex;
        scheduleRender();
        processQueue();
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
    resizeCanvas
  };
}
