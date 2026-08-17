import { initCanvasScrub } from '../utils/canvasScrub.js';

export function initInteriorTour() {
  const section = document.getElementById('interior-tour');
  if (!section) return;

  const isMobile = window.innerWidth < 768;

  section.innerHTML = `
    <div class="tour-canvas-container" style="position: relative; width: 100vw; height: 100vh; overflow: hidden; background-color: var(--charcoal);">
      
      ${isMobile ? `
        <!-- Mobile Image Fallback (<768px) -->
        <img id="tour-mobile-img" src="/frames2/ezgif-frame-001.png" alt="Interior Spaces" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1;">
      ` : `
        <!-- Desktop Full-bleed Canvas (100vw x 100vh) -->
        <canvas id="tour-canvas" style="position: absolute; top: 0; left: 0; width: 100vw; height: 100vh; object-fit: cover; display: block; z-index: 1;"></canvas>
      `}

      <!-- Dark Gradient Readability Overlay -->
      <div class="tour-gradient-overlay" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(to right, rgba(26, 26, 26, 0.65) 0%, rgba(26, 26, 26, 0) 55%); z-index: 5; pointer-events: none;"></div>

      <!-- Left-Side Fixed Text Overlay (Always Visible During Pin) -->
      <div id="tour-text-overlay" class="tour-text-block">
        
        <p style="font-family: var(--font-body); font-size: 10px; font-weight: 500; color: #C9A96E; letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 12px;">
          INTERIOR SPACES
        </p>

        <h2 class="tour-headline" style="font-family: var(--font-display); color: var(--white); font-weight: 400; line-height: 1.0; margin-bottom: 16px;">
          WHERE FUNCTION MEETS BEAUTY
        </h2>

        <p style="font-family: var(--font-body); font-size: 16px; color: rgba(255, 255, 255, 0.75); font-weight: 300; line-height: 1.6; margin-bottom: 24px;">
          Every material, every detail chosen with intention. Spaces that inspire as much as they serve.
        </p>

        <!-- CTA Link: Fades in at 90% scroll progress -->
        <a id="tour-portfolio-cta" href="#portfolio" class="tour-cta-link" style="display: inline-flex; align-items: center; gap: 8px; color: #C9A96E; font-family: var(--font-body); font-size: 16px; font-weight: 500; text-decoration: none; opacity: ${isMobile ? '1' : '0'}; transform: translateY(${isMobile ? '0' : '12px'}); transition: opacity 0.5s ease, transform 0.5s ease;">
          Explore Full Portfolio &rarr;
        </a>

      </div>

    </div>

    <style>
      .tour-text-block {
        position: absolute;
        left: 60px;
        top: 50%;
        transform: translateY(-50%);
        max-width: 380px;
        z-index: 10;
        pointer-events: auto;
      }

      .tour-headline {
        font-size: 52px;
      }

      .tour-cta-link:hover {
        color: var(--white);
        transform: translateX(4px) translateY(0) !important;
      }

      @media (max-width: 767px) {
        .tour-text-block {
          left: 50%;
          transform: translate(-50%, -50%);
          width: 88%;
          max-width: 100%;
          text-align: center;
        }
        .tour-headline {
          font-size: 36px;
        }
        .tour-gradient-overlay {
          background: rgba(26, 26, 26, 0.45) !important;
        }
        .tour-cta-link {
          justify-content: center;
        }
      }
    </style>
  `;

  if (isMobile) return;

  // Initialize Canvas Scrub: frames2, 270 frames, pinDistance: 1620px, textRevealAt: 0.90
  const canvasScrubInstance = initCanvasScrub({
    cloudFolder: 'frames2',
    canvasId: 'tour-canvas',
    totalFrames: 300,
    pinDistance: '+=1800px',
    textRevealAt: 0.90
  });

  const cta = document.getElementById('tour-portfolio-cta');

  section.addEventListener('revealText', (e) => {
    if (cta && !isMobile) {
      if (e.detail && e.detail.revealed) {
        cta.style.opacity = '1';
        cta.style.transform = 'translateY(0)';
      } else {
        cta.style.opacity = '0';
        cta.style.transform = 'translateY(12px)';
      }
    }
  });

  return canvasScrubInstance;
}
