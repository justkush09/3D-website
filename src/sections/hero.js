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

      <!-- Fixed Text Overlay (Centered with Masked Editorial Reveal) -->
      <div id="hero-text-overlay" class="revealed ${isMobile ? 'mobile-static' : ''}">
        
        <p class="hero-top-label revealed" style="font-family: var(--font-body); font-size: 11px; font-weight: 500; color: #C9A96E; letter-spacing: 0.22em; text-transform: uppercase; margin-bottom: 16px;">
          INDIAN MINIMALIST &nbsp;&middot;&nbsp; ARCHITECTURAL INTERIOR STUDIO
        </p>

        <h1 class="hero-headline" style="font-family: var(--font-display); color: var(--white); font-weight: 400; line-height: 1.02; margin-bottom: 20px; letter-spacing: -0.01em;">
          <span class="mask-reveal-block"><span class="mask-reveal-text revealed" style="transition-delay: 0.1s;">HOMES THAT FEEL</span></span>
          <span class="mask-reveal-block"><span class="mask-reveal-text revealed" style="transition-delay: 0.2s;">LIKE YOU.</span></span>
        </h1>

        <p class="hero-subtext revealed" style="font-family: var(--font-body); font-size: 18px; color: rgba(255, 255, 255, 0.85); font-weight: 300; margin-bottom: 36px; max-width: 580px; line-height: 1.5; margin-left: auto; margin-right: auto; transition-delay: 0.3s;">
          Thoughtful interiors designed around how you live, what you love, and what feels like home.
        </p>

        <div class="hero-cta-buttons revealed" style="display: flex; align-items: center; justify-content: center; width: 100%; transition-delay: 0.4s;">
          <a href="#cta" class="hero-cta-btn btn-open-consultation">
            START YOUR CONSULTATION <span class="hero-cta-arrow">&rarr;</span>
          </a>
        </div>

        <!-- Animated Downward Scroll Arrow Indicator -->
        <div id="hero-scroll-indicator" class="revealed" style="margin-top: 36px; display: flex; align-items: center; justify-content: center; gap: 10px; opacity: 0.85; transition: opacity 0.4s ease; transition-delay: 0.5s;">
          <span style="font-family: var(--font-body); font-size: 10px; text-transform: uppercase; letter-spacing: 0.22em; color: rgba(255,255,255,0.7);">Scroll to Experience</span>
          <svg class="scroll-arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: bounceArrow 2s infinite;">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <polyline points="19 12 12 19 5 12"></polyline>
          </svg>
        </div>
      </div>

    </div>

    <style>
      /* Ken Burns Camera Motion on Hero Canvas */
      .canvas-container canvas {
        animation: kenBurnsZoom 20s infinite alternate ease-in-out;
        transform-origin: center center;
      }

      @keyframes kenBurnsZoom {
        0% { transform: scale(1.02); }
        100% { transform: scale(1.06); }
      }

      /* Hero Layout & Typography Styling */
      #hero-text-overlay {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 90%;
        max-width: 800px;
        text-align: center;
        opacity: 1;
        z-index: 20;
        pointer-events: auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        transition: opacity 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      }

      .hero-headline {
        font-size: 72px;
      }

      /* Staggered Entrance Keyframes */
      .hero-stagger-1 { animation: fadeInUp 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards 0.2s; opacity: 0; }
      .hero-stagger-2 { animation: fadeInUp 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards 0.4s; opacity: 0; }
      .hero-stagger-3 { animation: fadeInUp 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards 0.6s; opacity: 0; }
      .hero-stagger-4 { animation: fadeInUp 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards 0.8s; opacity: 0; }

      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(28px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      #hero-text-overlay.revealed {
        opacity: 1;
        transform: translate(-50%, -50%);
      }

      /* Primary Centered CTA Button Styling */
      .hero-cta-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        background-color: #C9A96E;
        color: #1A1A1A;
        font-family: var(--font-body);
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        padding: 16px 36px;
        border-radius: 8px;
        text-decoration: none;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
        transition: background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
        position: relative;
        overflow: hidden;
      }

      .hero-cta-btn .hero-cta-arrow {
        display: inline-block;
        transition: transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      }

      .hero-cta-btn:hover {
        background-color: #D4B57A;
        transform: translateY(-3px);
        box-shadow: 0 10px 30px rgba(201, 169, 110, 0.35);
      }

      .hero-cta-btn:hover .hero-cta-arrow {
        transform: translateX(6px);
      }

      @keyframes bounceArrow {
        0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
        40% { transform: translateY(6px); }
        60% { transform: translateY(3px); }
      }

      /* Mobile Adjustments (<768px) */
      @media (max-width: 767px) {
        #hero-text-overlay {
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%) !important;
          width: 92%;
          text-align: center;
          opacity: 1 !important;
        }
        .hero-headline {
          font-size: 38px;
        }
        .hero-subtext {
          font-size: 15px;
        .hero-cta-btn {
          padding: 14px 28px;
          font-size: 12px;
          width: 100%;
          max-width: 320px;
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
