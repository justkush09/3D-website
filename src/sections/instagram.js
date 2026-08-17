export function initInstagram() {
  const section = document.getElementById('instagram');
  if (!section) return;

  const tilesData = [
    {
      label: "Living Space Harmony",
      image: "/journal-01-living.png",
      tag: "INTERIOR ARCHITECTURE"
    },
    {
      label: "Botanical Kitchen Details",
      image: "/journal-02-kitchen.png",
      tag: "MATERIALITY & DETAILS"
    },
    {
      label: "Golden Hour Illumination",
      image: "/journal-03-lighting.png",
      tag: "LIGHTING STUDY"
    },
    {
      label: "Terracotta Artisan Ceramics",
      image: "/journal-04-ceramics.png",
      tag: "ARTISANAL CRAFT"
    },
    {
      label: "Minimalist Linen Textiles",
      image: "/journal-05-textiles.png",
      tag: "TEXTILE CURATION"
    },
    {
      label: "Italian Joinery Craftsmanship",
      image: "/journal-06-joinery.png",
      tag: "CUSTOM JOINERY"
    }
  ];

  const tilesHtml = tilesData
    .map((tile, idx) => `
      <a href="#cta" class="insta-tile reveal-init" style="transition-delay: ${idx * 120}ms;">
        
        <!-- High Resolution Architectural Image -->
        <img class="insta-tile-img" src="${tile.image}" alt="${tile.label}" />

        <!-- Gradient Vignette & Title Overlay -->
        <div class="insta-tile-content">
          <span class="insta-tile-tag">${tile.tag}</span>
          <h3 class="insta-tile-label">${tile.label}</h3>
        </div>

        <!-- Subtle Architectural Instagram Hover Overlay -->
        <div class="insta-overlay">
          <span class="insta-hover-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </span>
        </div>

      </a>
    `)
    .join('');

  section.innerHTML = `
    <div class="instagram-section-wrapper" style="background-color: #FFFFFF; padding: 95px 20px 115px; width: 100%; box-sizing: border-box;">
      
      <!-- Centered Header with Masked Editorial Reveal -->
      <div style="text-align: center; max-width: 600px; margin: 0 auto 48px; display: flex; flex-direction: column; align-items: center;">
        <p class="reveal-init" style="font-family: var(--font-body); font-size: 11px; font-weight: 600; color: #C9A96E; letter-spacing: 0.22em; text-transform: uppercase; margin-bottom: 12px;">
          DESIGN JOURNAL
        </p>

        <h2 class="mask-reveal-block" style="font-family: var(--font-display); font-size: clamp(2rem, 3.8vw, 3rem); color: #1A1A1A; font-weight: 400; line-height: 1.1; margin-bottom: 8px;">
          <span class="mask-reveal-text">FOLLOW OUR JOURNEY</span>
        </h2>

        <div class="line-draw-x" style="width: 48px; height: 2px; background: #C9A96E; margin: 8px auto 14px;"></div>

        <a href="#" class="reveal-init" style="font-family: var(--font-body); font-size: 15px; color: #C9A96E; font-weight: 500; text-decoration: none; letter-spacing: 0.05em; transition-delay: 0.2s;">
          @studiointeriors &nbsp;&middot;&nbsp; ARCHITECTURAL ESSAYS
        </a>
      </div>

      <!-- 3-Column Responsive Grid with Clean Spacing -->
      <div class="insta-grid">
        ${tilesHtml}
      </div>

      <!-- Centered View All Link -->
      <div class="reveal-init" style="text-align: center; margin-top: 48px; transition-delay: 0.4s;">
        <a href="#" class="insta-view-all" style="display: inline-flex; align-items: center; gap: 8px; color: #C9A96E; font-family: var(--font-body); font-size: 13px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; text-decoration: none; transition: color 0.3s ease, transform 0.3s ease;">
          View All Essays on Instagram <span style="transition: transform 0.3s ease;" class="insta-arrow">&rarr;</span>
        </a>
      </div>

    </div>

    <style>
      .insta-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 24px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .insta-tile {
        aspect-ratio: 4 / 3;
        position: relative;
        overflow: hidden;
        display: block;
        cursor: pointer;
        text-decoration: none;
        border-radius: 4px;
        background-color: #1A1A1A;
        box-shadow: 0 6px 24px rgba(0, 0, 0, 0.06);
        transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease;
      }

      .insta-tile-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        display: block;
        transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), filter 0.65s ease;
        will-change: transform;
      }

      .insta-tile-content {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        padding: 24px 20px 18px;
        background: linear-gradient(to top, rgba(0, 0, 0, 0.82) 0%, rgba(0, 0, 0, 0.25) 60%, rgba(0, 0, 0, 0) 100%);
        z-index: 4;
        pointer-events: none;
        transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      }

      .insta-tile-tag {
        font-family: var(--font-body);
        font-size: 10px;
        font-weight: 600;
        color: #C9A96E;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        display: block;
        margin-bottom: 4px;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
      }

      .insta-tile-label {
        font-family: var(--font-display);
        font-size: 18px;
        color: #FFFFFF;
        font-weight: 400;
        margin: 0;
        line-height: 1.25;
        letter-spacing: -0.01em;
        text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
        transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), color 0.4s ease;
      }

      .insta-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(26, 26, 26, 0.28);
        opacity: 0;
        transition: opacity 0.4s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 5;
      }

      .insta-hover-icon {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: rgba(201, 169, 110, 0.3);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        border: 1px solid rgba(201, 169, 110, 0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        transform: scale(0.85);
        transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
      }

      .insta-tile:hover {
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.12);
      }

      .insta-tile:hover .insta-tile-img {
        transform: scale(1.04);
      }

      .insta-tile:hover .insta-tile-label {
        transform: translateY(-3px);
        color: #F8F5EE;
      }

      .insta-tile:hover .insta-overlay {
        opacity: 1;
      }

      .insta-tile:hover .insta-hover-icon {
        transform: scale(1);
      }

      .insta-view-all:hover {
        color: var(--deep-warm);
      }

      .insta-view-all:hover .insta-arrow {
        transform: translateX(4px);
      }

      @media (max-width: 991px) {
        .insta-grid {
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }
      }

      @media (max-width: 767px) {
        .instagram-section-wrapper {
          padding: 60px 20px 80px;
        }
        .insta-grid {
          grid-template-columns: 1fr;
          gap: 24px;
        }
        .insta-tile-label {
          font-size: 16px;
        }
      }
    </style>
  `;

  // Restrained 3D Tilt (Max 1.5 degrees for quiet luxury aesthetic)
  const tiles = section.querySelectorAll('.insta-tile');
  tiles.forEach((tile) => {
    tile.addEventListener('mousemove', (e) => {
      const rect = tile.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const tiltX = (y / (rect.height / 2)) * -1.5;
      const tiltY = (x / (rect.width / 2)) * 1.5;
      tile.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
    });

    tile.addEventListener('mouseleave', () => {
      tile.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
  });
}
