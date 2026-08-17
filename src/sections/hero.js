import { initCanvasScrub } from '../utils/canvasScrub.js';

export function initHero(onFirstFrameReady) {
  const section = document.getElementById('hero');
  if (!section) return;

  const isMobile = window.innerWidth < 768;

  section.innerHTML = `
    <!-- Full-bleed Canvas Container -->
    <div class="hero-canvas-container" style="position: relative; width: 100vw; height: 100vh; overflow: hidden; background-color: var(--charcoal);">
      
      ${isMobile ? `
        <!-- Mobile Image Fallback (<768px) -->
        <img id="hero-mobile-img" src="/frames1/ezgif-frame-001.png" alt="Indian Minimalist Interior" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1;">
      ` : `
        <!-- Desktop Full-bleed Canvas (100vw x 100vh) -->
        <canvas id="hero-canvas" style="position: absolute; top: 0; left: 0; width: 100vw; height: 100vh; object-fit: cover; display: block; z-index: 1;"></canvas>
      `}

      <!-- Bottom Center Minimal Loading Indicator -->
      <div id="hero-loader-bar-container" style="position: absolute; bottom: 30px; left: 50%; transform: translateX(-50%); width: 180px; height: 2px; background: rgba(201, 169, 110, 0.2); z-index: 30; border-radius: 2px; overflow: hidden; transition: opacity 0.4s ease, visibility 0.4s ease;">
        <div id="hero-loader-bar-fill" style="width: 0%; height: 100%; background: var(--gold); transition: width 0.15s ease;"></div>
      </div>

      <!-- Fixed Text Overlay -->
      <div id="hero-text-overlay" class="${isMobile ? 'mobile-static' : ''}" style="position: absolute; z-index: 20; pointer-events: auto;">
        
        <p class="hero-top-label" style="font-family: var(--font-body); font-size: 11px; font-weight: 500; color: #C9A96E; letter-spacing: 0.22em; text-transform: uppercase; margin-bottom: 16px;">
          INDIAN MINIMALIST &nbsp;&middot;&nbsp; ARCHITECTURAL INTERIOR STUDIO
        </p>

        <h1 class="hero-headline" style="font-family: var(--font-display); color: var(--white); font-weight: 400; line-height: 1.02; margin-bottom: 20px; letter-spacing: -0.01em;">
          HOMES THAT FEEL<br>LIKE YOU.
        </h1>

        <p class="hero-subtext" style="font-family: var(--font-body); font-size: 18px; color: rgba(255, 255, 255, 0.85); font-weight: 300; margin-bottom: 36px; max-width: 540px; line-height: 1.5;">
          Thoughtful interiors designed around how you live, what you love, and what feels like home.
        </p>

        <div class="hero-cta-buttons" style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap;">
          <a href="#cta" class="hero-cta-btn btn-open-consultation" style="display: inline-flex; align-items: center; justify-content: center; background-color: #C9A96E; color: #1A1A1A; font-family: var(--font-body); font-size: 13px; font-weight: 600; letter-spacing: 0.08em; padding: 16px 32px; border-radius: 2px; text-decoration: none; transition: all 0.3s ease; box-shadow: 0 4px 20px rgba(0,0,0,0.25);">
            START YOUR CONSULTATION &rarr;
          </a>
          <a href="#portfolio" class="hero-cta-btn-secondary" style="display: inline-flex; align-items: center; justify-content: center; background-color: rgba(255,255,255,0.06); backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,0.3); color: var(--white); font-family: var(--font-body); font-size: 13px; font-weight: 500; letter-spacing: 0.08em; padding: 16px 32px; border-radius: 2px; text-decoration: none; transition: all 0.3s ease;">
            EXPLORE OUR WORK
          </a>
        </div>

        <!-- Animated Downward Scroll Arrow Indicator -->
        <div id="hero-scroll-indicator" style="margin-top: 40px; display: flex; align-items: center; gap: 10px; opacity: 0.8; transition: opacity 0.4s ease;">
          <span style="font-family: var(--font-body); font-size: 10px; text-transform: uppercase; letter-spacing: 0.22em; color: rgba(255,255,255,0.7);">Scroll to Experience</span>
          <svg class="scroll-arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: bounceArrow 2s infinite;">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <polyline points="19 12 12 19 5 12"></polyline>
          </svg>
        </div>
      </div>

    </div>

    <style>
      /* Hero Layout & Typography Styling */
      #hero-text-overlay {
        bottom: 60px;
        left: 60px;
        max-width: 680px;
        opacity: 1;
        transform: translateY(0);
        transition: opacity 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      }

      .hero-headline {
        font-size: 72px;
      }

      #hero-text-overlay.revealed {
        opacity: 1;
        transform: translateY(0);
      }

      .hero-cta-btn:hover {
        background-color: var(--deep-warm);
        transform: translateY(-2px);
      }

      @keyframes bounceArrow {
        0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
        40% { transform: translateY(6px); }
        60% { transform: translateY(3px); }
      }

      /* Mobile Adjustments (<768px) */
      @media (max-width: 767px) {
        #hero-text-overlay {
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%);
          width: 90%;
          text-align: center;
          opacity: 1 !important;
          transform: translateX(-50%) translateY(0) !important;
        }
        .hero-headline {
          font-size: 40px;
        }
        .hero-subtext {
          margin-left: auto;
          margin-right: auto;
          font-size: 16px;
        }
        #hero-scroll-indicator {
          justify-content: center;
        }
      }
    </style>
  `;

  const loaderContainer = document.getElementById('hero-loader-bar-container');
  const loaderFill = document.getElementById('hero-loader-bar-fill');
  const overlayText = document.getElementById('hero-text-overlay');
  const scrollIndicator = document.getElementById('hero-scroll-indicator');

  // Hide scroll indicator on user scroll
  const handleUserScroll = () => {
    if (window.scrollY > 50 && scrollIndicator) {
      scrollIndicator.style.opacity = '0';
    }
  };
  window.addEventListener('scroll', handleUserScroll, { passive: true });

  if (isMobile) {
    if (loaderContainer) loaderContainer.style.display = 'none';
    if (onFirstFrameReady) onFirstFrameReady();
    return;
  }

  // Initialize Canvas Scrub with requested specs:
  // cloudFolder: 'frames1', canvasId: 'hero-canvas', totalFrames: 270, textRevealAt: 0.85
  const canvasScrubInstance = initCanvasScrub({
    cloudFolder: 'frames1',
    canvasId: 'hero-canvas',
    totalFrames: 300,
    pinDistance: '+=1800px', // 300 frames * 6px for 1:1 scroll
    textRevealAt: 0.85,
    onProgress: (ratio) => {
      if (loaderFill) loaderFill.style.width = `${Math.round(ratio * 100)}%`;
    },
    onFirstFrameReady: () => {
      if (loaderContainer) {
        loaderContainer.style.opacity = '0';
        setTimeout(() => {
          loaderContainer.style.display = 'none';
        }, 400);
      }
      if (onFirstFrameReady) onFirstFrameReady();
    }
  });

  // Listen for revealText event (85% scroll progress)
  section.addEventListener('revealText', (e) => {
    if (overlayText && !isMobile) {
      if (e.detail && e.detail.revealed) {
        overlayText.classList.add('revealed');
      } else {
        overlayText.classList.remove('revealed');
      }
    }
  });

  return canvasScrubInstance;
}
