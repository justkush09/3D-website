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
 * Shared Canvas Scrub Function used by hero.js and interior-tour.js
 */
export function initCanvasScrub({
  cloudFolder,
  canvasId,
  totalFrames = 270,
  pinDistance = '+=1620px',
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
  const images = [];
  let loadedCount = 0;
  let hasTriggeredFirstFrame = false;
  let currentFrameIndex = 0;

  // Get nearest loaded image if target frame is still downloading
  function getNearestLoadedImage(targetIndex) {
    if (images[targetIndex] && images[targetIndex].complete && images[targetIndex].naturalWidth > 0) {
      return images[targetIndex];
    }
    // Search backward first, then forward
    for (let offset = 1; offset < totalFrames; offset++) {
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

  // Set canvas render resolution with devicePixelRatio (DPR) for retina sharpness
  function resizeCanvas() {
    const parent = canvas.parentElement || document.body;
    const cssWidth = parent.clientWidth || window.innerWidth;
    const cssHeight = parent.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = cssWidth * dpr;
    canvas.height = cssHeight * dpr;
    canvas.style.width = `${cssWidth}px`;
    canvas.style.height = `${cssHeight}px`;

    renderFrame(currentFrameIndex);
  }

  function renderFrame(index) {
    currentFrameIndex = Math.min(totalFrames - 1, Math.max(0, index));
    const img = getNearestLoadedImage(currentFrameIndex);

    if (!img || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssWidth = canvas.width / dpr;
    const cssHeight = canvas.height / dpr;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, cssWidth, cssHeight);

    // Object-fit: cover math (fill canvas width/height, crop overflow)
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;

    const scale = Math.max(cssWidth / imgWidth, cssHeight / imgHeight);
    const x = (cssWidth - imgWidth * scale) / 2;
    const y = (cssHeight - imgHeight * scale) / 2;

    ctx.drawImage(img, x, y, imgWidth * scale, imgHeight * scale);
    ctx.restore();
  }

  function handleFrameLoaded(index, img) {
    images[index] = img;
    loadedCount++;

    if (onProgress) {
      onProgress(loadedCount / totalFrames, loadedCount, totalFrames);
    }

    if (index === 0 && !hasTriggeredFirstFrame) {
      hasTriggeredFirstFrame = true;
      if (onFirstFrameReady) onFirstFrameReady();
      renderFrame(0);
    }

    if (index === currentFrameIndex) {
      renderFrame(currentFrameIndex);
    }
  }

  // Preload frames into image array — prioritize Frame 0 first for instant initial mobile render
  function loadFrame(i, onComplete) {
    const img = new Image();
    img.src = getFrameURL(cloudFolder, i);

    img.onload = () => {
      handleFrameLoaded(i, img);
      if (onComplete) onComplete();
    };

    img.onerror = () => {
      // Retry or generate procedural fallback if file missing
      const fallbackCanvas = document.createElement('canvas');
      fallbackCanvas.width = 1920;
      fallbackCanvas.height = 1080;
      const fctx = fallbackCanvas.getContext('2d');
      fctx.fillStyle = '#1e1c19';
      fctx.fillRect(0, 0, 1920, 1080);
      fctx.fillStyle = '#C9A96E';
      fctx.font = '24px "Playfair Display", Georgia, serif';
      fctx.fillText(`Frame ${i + 1}`, 100, 100);
      
      const fallbackImg = new Image();
      fallbackImg.src = fallbackCanvas.toDataURL();
      handleFrameLoaded(i, fallbackImg);
      if (onComplete) onComplete();
    };
  }

  // Load Frame 0 first to ensure instant initial render and onFirstFrameReady trigger
  loadFrame(0, () => {
    // Progressively load remaining frames
    for (let i = 1; i < totalFrames; i++) {
      loadFrame(i);
    }
  });

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  const triggerContainer = canvas.closest('section') || canvas.parentElement;

  // GSAP ScrollTrigger with pin: true, scrub: true (0s easing for 1:1 scroll feel), end: pinDistance
  const trigger = ScrollTrigger.create({
    trigger: triggerContainer,
    pin: true,
    scrub: true,
    start: 'top top',
    end: pinDistance,
    onUpdate: (self) => {
      const progress = self.progress;
      // Clamp frameIndex between 0 and totalFrames - 1
      const frameIndex = Math.min(totalFrames - 1, Math.max(0, Math.floor(progress * (totalFrames - 1))));
      renderFrame(frameIndex);

      // Custom revealText event when progress >= textRevealAt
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
