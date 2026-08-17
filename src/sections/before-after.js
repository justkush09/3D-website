export function initBeforeAfter() {
  const section = document.getElementById('before-after');
  if (!section) return;

  section.innerHTML = `
    <div class="ba-showcase-wrapper">
      
      <!-- Centered Section Header with Generous Navbar Clearance -->
      <div class="ba-header">
        <p class="reveal-init ba-eyebrow">TRANSFORMATION</p>

        <h2 class="mask-reveal-block ba-title">
          <span class="mask-reveal-text">BEFORE & AFTER</span>
        </h2>

        <div class="line-draw-x ba-line"></div>

        <p class="reveal-init ba-subtext">
          See the transformation from an existing space to a curated luxury residence.
        </p>
      </div>

      <!-- Main Showcase Container for Interactive Slider -->
      <div class="ba-image-container reveal-init" id="ba-container">
        <div class="ba-slider-frame" id="ba-slider-frame" role="region" aria-label="Before and after image comparison slider">
          
          <!-- BEFORE Base Image (Bottom Layer - Traditional Room) -->
          <img 
            src="/before-interior.jpg" 
            alt="Original room before redesign showing floral sofa, window, ceiling fan, and clock" 
            class="ba-img ba-img-before" 
            draggable="false"
          />

          <!-- AFTER Clipped Image (Top Layer - Redesigned Room) -->
          <div class="ba-after-wrapper" id="ba-after-wrapper">
            <img 
              src="/after-interior.jpg" 
              alt="Redesigned luxury room showing cream sectional sofa, architectural lighting, fireplace, and shelving" 
              class="ba-img ba-img-after" 
              draggable="false"
            />
          </div>

          <!-- Corner Labels -->
          <div class="ba-label ba-label-before">BEFORE</div>
          <div class="ba-label ba-label-after">AFTER</div>

          <!-- Draggable Divider Line & Circular Handle -->
          <div class="ba-divider-line" id="ba-divider">
            <div 
              class="ba-handle" 
              id="ba-handle" 
              aria-label="Before and after slider control" 
              role="slider" 
              aria-valuenow="50" 
              aria-valuemin="0" 
              aria-valuemax="100"
              tabindex="0"
            >
              <svg class="ba-handle-arrows" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#C9A96E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 3 12 9 6"></polyline>
                <polyline points="15 6 21 12 15 18"></polyline>
              </svg>
            </div>
          </div>

        </div>
      </div>

    </div>

    <style>
      #before-after {
        scroll-margin-top: 90px;
      }

      .ba-showcase-wrapper {
        background-color: #FAF8F5;
        padding: 140px 20px 110px;
        width: 100%;
        box-sizing: border-box;
        overflow: hidden;
        border-top: 1px solid rgba(201, 169, 110, 0.15);
        border-bottom: 1px solid rgba(201, 169, 110, 0.15);
      }

      .ba-header {
        text-align: center;
        max-width: 680px;
        margin: 0 auto 48px;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .ba-eyebrow {
        font-family: var(--font-body, 'Inter', sans-serif);
        font-size: 11px;
        font-weight: 600;
        color: #C9A96E;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        margin-bottom: 12px;
      }

      .ba-title {
        font-family: var(--font-display, 'Playfair Display', serif);
        font-size: clamp(2.2rem, 4.4vw, 3.4rem);
        color: #1A1A1A;
        font-weight: 400;
        line-height: 1.08;
        margin-bottom: 12px;
        letter-spacing: -0.01em;
      }

      .ba-line {
        width: 48px;
        height: 2px;
        background: #C9A96E;
        margin: 8px auto 16px;
      }

      .ba-subtext {
        font-family: var(--font-body, 'Inter', sans-serif);
        font-size: 16px;
        color: #666666;
        font-weight: 300;
        line-height: 1.5;
        margin: 0 auto;
        max-width: 54ch;
        transition-delay: 0.2s;
      }

      /* Entrance Animation Container */
      .ba-image-container {
        width: calc(100% - 80px);
        max-width: 1200px;
        margin: 0 auto;
        padding: 0;
        box-sizing: border-box;
        transform: translateY(15px) scale(1.03);
        opacity: 0;
        transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.9s ease;
        will-change: transform, opacity;
      }

      .ba-image-container.revealed {
        transform: translateY(0) scale(1);
        opacity: 1;
      }

      /* Main Large Slider Frame matching native 681/1024 image aspect ratio with zero black side bars */
      .ba-slider-frame {
        position: relative;
        width: 100%;
        aspect-ratio: 681 / 1024;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 20px 60px rgba(26, 26, 26, 0.08);
        background-color: #FAF8F5;
        user-select: none;
        -webkit-user-select: none;
        touch-action: none;
        cursor: ew-resize;
      }

      /* Edge-to-Edge Image rendering without black bars */
      .ba-img {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        display: block;
        pointer-events: none;
        user-select: none;
        -webkit-user-drag: none;
        image-rendering: -webkit-optimize-contrast;
      }

      .ba-img-before {
        z-index: 1;
      }

      /* Clipped Top Layer for AFTER image (inset from left by slider position) */
      .ba-after-wrapper {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 2;
        overflow: hidden;
        pointer-events: none;
        clip-path: inset(0 0 0 50%);
        will-change: clip-path;
      }

      .ba-img-after {
        z-index: 2;
      }

      /* Corner Labels */
      .ba-label {
        position: absolute;
        top: 24px;
        z-index: 5;
        padding: 7px 16px;
        border-radius: 4px;
        background: rgba(26, 26, 26, 0.75);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        color: #FAF8F5;
        font-family: var(--font-body, 'Inter', sans-serif);
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        border: 1px solid rgba(201, 169, 110, 0.35);
        pointer-events: none;
        user-select: none;
        box-shadow: 0 2px 12px rgba(0,0,0,0.18);
      }

      .ba-label-before {
        left: 24px;
      }

      .ba-label-after {
        right: 24px;
      }

      /* Vertical Divider Line */
      .ba-divider-line {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 50%;
        width: 2px;
        background-color: #C9A96E;
        z-index: 6;
        pointer-events: none;
        box-shadow: 0 0 12px rgba(0, 0, 0, 0.35);
        will-change: left;
      }

      /* Circular Handle */
      .ba-handle {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 52px;
        height: 52px;
        border-radius: 50%;
        background-color: #FFFFFF;
        border: 2px solid #C9A96E;
        box-shadow: 0 4px 24px rgba(0, 0, 0, 0.25), 0 0 0 4px rgba(201, 169, 110, 0.15);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: grab;
        pointer-events: auto;
        outline: none;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
      }

      .ba-slider-frame:active .ba-handle,
      .ba-handle:focus-visible {
        cursor: grabbing;
        transform: translate(-50%, -50%) scale(1.08);
        box-shadow: 0 6px 28px rgba(0, 0, 0, 0.3), 0 0 0 6px rgba(201, 169, 110, 0.25);
      }

      .ba-handle-arrows {
        display: block;
        pointer-events: none;
      }

      @media (max-width: 991px) {
        .ba-image-container {
          width: calc(100% - 40px);
        }
      }

      @media (max-width: 767px) {
        .ba-showcase-wrapper {
          padding: 100px 16px 80px;
        }
        .ba-image-container {
          width: 100%;
          padding: 0;
        }
        .ba-slider-frame {
          border-radius: 6px;
          aspect-ratio: 681 / 1024;
        }
        .ba-handle {
          width: 44px;
          height: 44px;
        }
        .ba-handle-arrows {
          width: 18px;
          height: 18px;
        }
        .ba-label {
          top: 14px;
          padding: 5px 12px;
          font-size: 10px;
        }
        .ba-label-before {
          left: 14px;
        }
        .ba-label-after {
          right: 14px;
        }
      }
    </style>
  `;

  // Elements
  const sliderFrame = section.querySelector('#ba-slider-frame');
  const afterWrapper = section.querySelector('#ba-after-wrapper');
  const divider = section.querySelector('#ba-divider');
  const handle = section.querySelector('#ba-handle');

  if (!sliderFrame || !afterWrapper || !divider || !handle) return;

  let isDragging = false;
  let currentPos = 50; // percentage (0 to 100)
  let rafId = null;

  function updateSlider(pos) {
    currentPos = Math.max(0, Math.min(100, pos));
    if (!rafId) {
      rafId = requestAnimationFrame(() => {
        // Top AFTER image layer clipped from left by currentPos%
        afterWrapper.style.clipPath = `inset(0 0 0 ${currentPos}%)`;
        divider.style.left = `${currentPos}%`;
        handle.setAttribute('aria-valuenow', Math.round(currentPos));
        rafId = null;
      });
    }
  }

  function getPercentageFromEvent(e) {
    const rect = sliderFrame.getBoundingClientRect();
    const clientX = e.touches && e.touches.length > 0 ? e.touches[0].clientX : e.clientX;
    const x = clientX - rect.left;
    return (x / rect.width) * 100;
  }

  function onPointerDown(e) {
    isDragging = true;
    try {
      sliderFrame.setPointerCapture(e.pointerId);
    } catch (err) {
      // fallback
    }
    updateSlider(getPercentageFromEvent(e));
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    updateSlider(getPercentageFromEvent(e));
  }

  function onPointerUp(e) {
    if (isDragging) {
      isDragging = false;
      try {
        sliderFrame.releasePointerCapture(e.pointerId);
      } catch (err) {
        // ignore
      }
    }
  }

  // Keyboard accessibility
  handle.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      updateSlider(currentPos - 2);
      e.preventDefault();
    } else if (e.key === 'ArrowRight') {
      updateSlider(currentPos + 2);
      e.preventDefault();
    } else if (e.key === 'Home') {
      updateSlider(0);
      e.preventDefault();
    } else if (e.key === 'End') {
      updateSlider(100);
      e.preventDefault();
    }
  });

  // Attach pointer events to slider container
  sliderFrame.addEventListener('pointerdown', onPointerDown);
  sliderFrame.addEventListener('pointermove', onPointerMove);
  sliderFrame.addEventListener('pointerup', onPointerUp);
  sliderFrame.addEventListener('pointercancel', onPointerUp);

  // Initial position = 50%
  updateSlider(50);

  // Viewport entrance animation
  const container = section.querySelector('.ba-image-container');
  if (container) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            container.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(container);
  }
}
