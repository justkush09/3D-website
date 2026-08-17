import gsap from 'gsap';

export function initBeforeAfter() {
  const section = document.getElementById('before-after');
  if (!section) return;

  section.innerHTML = `
    <div class="ba-section-wrapper" style="background-color: #2D2B27; color: var(--white); width: 100%; position: relative; overflow: hidden;">
      
      <!-- Centered Header Block -->
      <div style="padding: 80px 20px 40px; text-align: center; max-width: 800px; margin: 0 auto;">
        <p style="font-family: var(--font-body); font-size: 10px; font-weight: 500; color: #C9A96E; letter-spacing: 0.22em; text-transform: uppercase; margin-bottom: 12px;">
          TRANSFORMATION
        </p>

        <h2 class="ba-main-heading" style="font-family: var(--font-display); color: var(--white); font-weight: 400; line-height: 1.05; margin-bottom: 14px;">
          BEFORE & AFTER
        </h2>

        <p style="font-family: var(--font-body); font-size: 16px; color: rgba(255, 255, 255, 0.6); font-weight: 300; margin-bottom: 20px;">
          Drag to reveal the transformation
        </p>

        <!-- Oscillating Arrow Indicator -->
        <div style="display: flex; justify-content: center; align-items: center;">
          <svg class="ba-oscillate-svg" width="32" height="16" viewBox="0 0 32 16" fill="none" stroke="#C9A96E" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M7 4L3 8L7 12"></path>
            <path d="M3 8H29"></path>
            <path d="M25 4L29 8L25 12"></path>
          </svg>
        </div>
      </div>

      <!-- Full-Width Drag Reveal Slider Container -->
      <div id="ba-slider-container" class="ba-slider-container">
        
        <!-- Layer 1 (Bottom): AFTER Image -->
        <div class="ba-layer ba-after-layer">
          <div class="ba-after-visual">
            <div style="position: absolute; top: 50%; right: 12%; transform: translateY(-50%); text-align: right; pointer-events: none; max-width: 450px;">
              <span style="font-family: var(--font-display); font-size: clamp(1.4rem, 2.8vw, 2.5rem); color: var(--charcoal); letter-spacing: 2px; display: block;">CURATED LUXURY RESIDENCE</span>
              <p style="font-family: var(--font-body); font-size: 12px; color: var(--deep-warm); margin-top: 6px; letter-spacing: 1px;">TAILORED INTERIOR & ILLUMINATION</p>
            </div>
          </div>
          <!-- AFTER Badge -->
          <div class="ba-badge ba-after-badge">AFTER</div>
        </div>

        <!-- Layer 2 (Top): BEFORE Image with clip-path -->
        <div id="ba-before-layer" class="ba-layer ba-before-layer">
          <div class="ba-before-visual">
            <div style="position: absolute; top: 50%; left: 12%; transform: translateY(-50%); text-align: left; pointer-events: none; max-width: 450px;">
              <span style="font-family: var(--font-display); font-size: clamp(1.4rem, 2.8vw, 2.5rem); color: #3a342c; letter-spacing: 2px; display: block;">RAW SPATIAL FRAMEWORK</span>
              <p style="font-family: var(--font-body); font-size: 12px; color: #5a5046; margin-top: 6px; letter-spacing: 1px;">INITIAL SITE DISCOVERY</p>
            </div>
          </div>
          <!-- BEFORE Badge -->
          <div class="ba-badge ba-before-badge">BEFORE</div>
        </div>

        <!-- Vertical Divider Line -->
        <div id="ba-divider" class="ba-divider"></div>

        <!-- Drag Handle Circle -->
        <div id="ba-handle" class="ba-handle">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
            <polyline points="15 18 9 12 15 6" transform="rotate(180 12 12)"></polyline>
          </svg>
        </div>

      </div>

      <!-- Below Slider: 3 Editorial Stat Boxes -->
      <div class="ba-stats-container">
        <div class="ba-stat-box">
          <span class="ba-stat-number">200+</span>
          <span class="ba-stat-label">Projects Completed</span>
        </div>
        <div class="ba-stat-divider"></div>
        <div class="ba-stat-box">
          <span class="ba-stat-number">15</span>
          <span class="ba-stat-label">Years of Experience</span>
        </div>
        <div class="ba-stat-divider"></div>
        <div class="ba-stat-box">
          <span class="ba-stat-number">50+</span>
          <span class="ba-stat-label">Design Awards</span>
        </div>
      </div>

    </div>

    <style>
      .ba-main-heading {
        font-size: 56px;
      }

      .ba-oscillate-svg {
        animation: oscillateArrows 2s ease-in-out infinite;
      }

      @keyframes oscillateArrows {
        0%, 100% { transform: translateX(-8px); }
        50% { transform: translateX(8px); }
      }

      .ba-slider-container {
        position: relative;
        width: 100vw;
        height: 68vh;
        overflow: hidden;
        cursor: col-resize;
        user-select: none;
        touch-action: pan-y;
      }

      .ba-layer {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
      }

      .ba-after-layer {
        z-index: 1;
      }

      .ba-after-visual {
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #f0e8d8 0%, #e8d5b0 30%, #d4bc90 60%, #f5ede0 100%);
        position: relative;
      }

      .ba-after-visual::before {
        content: '';
        position: absolute;
        top: 0; left: 0; width: 100%; height: 100%;
        background: radial-gradient(circle at center, rgba(255,255,255,0.4) 0%, rgba(201,169,110,0.15) 60%, transparent 100%);
        pointer-events: none;
      }

      .ba-before-layer {
        z-index: 2;
        clip-path: inset(0 50% 0 0);
        will-change: clip-path;
        transition: none;
      }

      .ba-before-visual {
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #b8b0a8 0%, #a09890 30%, #8c8278 60%, #d4c8bc 100%);
        position: relative;
      }

      .ba-before-visual::before {
        content: '';
        position: absolute;
        top: 0; left: 0; width: 100%; height: 100%;
        background-image: linear-gradient(rgba(80,70,60,0.08) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(80,70,60,0.08) 1px, transparent 1px);
        background-size: 50px 50px;
        pointer-events: none;
      }

      .ba-badge {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        padding: 6px 14px;
        border-radius: 4px;
        font-family: var(--font-body);
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.14em;
        color: var(--white);
        z-index: 5;
      }

      .ba-before-badge {
        left: 20px;
        background: rgba(0, 0, 0, 0.55);
        backdrop-filter: blur(4px);
      }

      .ba-after-badge {
        right: 20px;
        background: rgba(201, 169, 110, 0.85);
      }

      .ba-divider {
        position: absolute;
        top: 0;
        left: 50%;
        height: 100%;
        width: 2px;
        background: rgba(255, 255, 255, 0.9);
        will-change: left;
        z-index: 8;
        transform: translateX(-50%);
      }

      .ba-handle {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(1);
        width: 52px;
        height: 52px;
        background: var(--white);
        border: 2px solid rgba(201, 169, 110, 0.6);
        border-radius: 50%;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10;
        cursor: grab;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
      }

      .ba-handle:hover, .ba-handle.active {
        transform: translate(-50%, -50%) scale(1.1);
        box-shadow: 0 6px 28px rgba(0, 0, 0, 0.4);
        cursor: grabbing;
      }

      /* Editorial Stat Boxes */
      .ba-stats-container {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 48px 20px 80px;
        background-color: #2D2B27;
        gap: 40px;
      }

      .ba-stat-box {
        text-align: center;
        flex: 1;
        max-width: 260px;
      }

      .ba-stat-number {
        font-family: var(--font-display);
        font-size: 52px;
        color: #C9A96E;
        display: block;
        line-height: 1;
        margin-bottom: 8px;
      }

      .ba-stat-label {
        font-family: var(--font-body);
        font-size: 13px;
        color: rgba(255, 255, 255, 0.7);
        letter-spacing: 0.05em;
      }

      .ba-stat-divider {
        width: 1px;
        height: 60px;
        background: rgba(201, 169, 110, 0.3);
      }

      @media (max-width: 767px) {
        .ba-main-heading { font-size: 36px; }
        .ba-slider-container { height: 48vh; }
        .ba-handle { width: 60px; height: 60px; }
        .ba-stats-container {
          flex-direction: column;
          gap: 28px;
          padding: 40px 20px 60px;
        }
        .ba-stat-divider {
          width: 80px;
          height: 1px;
        }
      }
    </style>
  `;

  const container = document.getElementById('ba-slider-container');
  const beforeLayer = document.getElementById('ba-before-layer');
  const divider = document.getElementById('ba-divider');
  const handle = document.getElementById('ba-handle');

  if (!container || !beforeLayer || !divider || !handle) return;

  let isDragging = false;
  let currentPercent = 50;

  function updateSlider(percent) {
    currentPercent = Math.max(2, Math.min(98, percent));
    divider.style.left = `${currentPercent}%`;
    handle.style.left = `${currentPercent}%`;
    beforeLayer.style.clipPath = `inset(0 ${100 - currentPercent}% 0 0)`;
  }

  function onDrag(clientX) {
    const rect = container.getBoundingClientRect();
    let percent = ((clientX - rect.left) / rect.width) * 100;
    percent = Math.max(2, Math.min(98, percent));
    requestAnimationFrame(() => updateSlider(percent));
  }

  // Mouse event listeners
  const startMouseDrag = (e) => {
    isDragging = true;
    handle.classList.add('active');
    beforeLayer.style.transition = 'none';
    onDrag(e.clientX);
  };

  const moveMouseDrag = (e) => {
    if (!isDragging) return;
    onDrag(e.clientX);
  };

  const stopMouseDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    handle.classList.remove('active');
    beforeLayer.style.transition = 'clip-path 0.15s ease';
  };

  container.addEventListener('mousedown', startMouseDrag);
  document.addEventListener('mousemove', moveMouseDrag);
  document.addEventListener('mouseup', stopMouseDrag);

  // Touch event listeners (passive: true)
  const startTouchDrag = (e) => {
    isDragging = true;
    handle.classList.add('active');
    beforeLayer.style.transition = 'none';
    if (e.touches && e.touches[0]) {
      onDrag(e.touches[0].clientX);
    }
  };

  const moveTouchDrag = (e) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      onDrag(e.touches[0].clientX);
    }
  };

  const stopTouchDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    handle.classList.remove('active');
    beforeLayer.style.transition = 'clip-path 0.15s ease';
  };

  container.addEventListener('touchstart', startTouchDrag, { passive: true });
  document.addEventListener('touchmove', moveTouchDrag, { passive: true });
  document.addEventListener('touchend', stopTouchDrag, { passive: true });

  // Auto-Demo GSAP Animation on 40% Intersection
  let hasAutoDemoed = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasAutoDemoed) {
          hasAutoDemoed = true;
          
          // GSAP Auto-Demo sequence
          const demoObj = { value: 50 };
          gsap.timeline()
            .to(demoObj, {
              value: 22,
              duration: 0.9,
              ease: 'power2.inOut',
              onUpdate: () => updateSlider(demoObj.value)
            })
            .to(demoObj, {
              value: 50,
              duration: 0.9,
              delay: 0.5,
              ease: 'power2.inOut',
              onUpdate: () => updateSlider(demoObj.value)
            });
        }
      });
    },
    { threshold: 0.4 }
  );

  observer.observe(section);
}
