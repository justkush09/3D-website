export function initInstagram() {
  const section = document.getElementById('instagram');
  if (!section) return;

  const tilesData = [
    {
      label: "Living Space Harmony",
      gradient: "linear-gradient(135deg, #f5efe6 0%, #e6dacb 100%)"
    },
    {
      label: "Botanical Kitchen Details",
      gradient: "linear-gradient(135deg, #dfebd8 0%, #b8c7b0 100%)"
    },
    {
      label: "Golden Hour Illumination",
      gradient: "linear-gradient(135deg, #f7e6c4 0%, #d8bc8a 100%)"
    },
    {
      label: "Terracotta Artisan Ceramics",
      gradient: "linear-gradient(135deg, #ebd2c8 0%, #c49d8f 100%)"
    },
    {
      label: "Minimalist Linen Textiles",
      gradient: "linear-gradient(135deg, #faf7f2 0%, #ded7cd 100%)"
    },
    {
      label: "Italian Joinery Craftsmanship",
      gradient: "linear-gradient(135deg, #e5e0db 0%, #baaeb7 100%)"
    }
  ];

  const tilesHtml = tilesData
    .map(tile => `
      <a href="#" class="insta-tile" style="background: ${tile.gradient};">
        <div class="insta-tile-label">${tile.label}</div>
        <div class="insta-overlay">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
        </div>
      </a>
    `)
    .join('');

  section.innerHTML = `
    <div class="instagram-section-wrapper" style="background-color: #FFFFFF; padding: 80px 20px 100px; width: 100%; box-sizing: border-box;">
      
      <!-- Centered Header -->
      <div style="text-align: center; max-width: 600px; margin: 0 auto 40px;">
        <h2 style="font-family: var(--font-display); font-size: clamp(1.8rem, 3.5vw, 2.5rem); color: #1A1A1A; font-weight: 400; line-height: 1.1; margin-bottom: 8px;">
          FOLLOW OUR JOURNEY
        </h2>
        <a href="#" style="font-family: var(--font-body); font-size: 16px; color: #C9A96E; font-weight: 500; text-decoration: none;">
          @studiointeriors
        </a>
      </div>

      <!-- 3-Column Responsive Grid with 3px Gap -->
      <div class="insta-grid">
        ${tilesHtml}
      </div>

      <!-- Centered View All Link -->
      <div style="text-align: center; margin-top: 40px;">
        <a href="#" class="insta-view-all" style="display: inline-flex; align-items: center; gap: 6px; color: #C9A96E; font-family: var(--font-body); font-size: 14px; font-weight: 500; text-decoration: none; transition: color 0.2s ease, transform 0.2s ease;">
          View All on Instagram &rarr;
        </a>
      </div>

    </div>

    <style>
      .insta-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 3px;
        max-width: 1000px;
        margin: 0 auto;
      }

      .insta-tile {
        aspect-ratio: 1 / 1;
        position: relative;
        overflow: hidden;
        display: block;
        cursor: pointer;
        text-decoration: none;
      }

      .insta-tile-label {
        position: absolute;
        bottom: 12px;
        left: 12px;
        right: 12px;
        font-family: var(--font-body);
        font-size: 11px;
        color: rgba(26, 26, 26, 0.6);
        font-weight: 400;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        pointer-events: none;
      }

      .insta-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(26, 26, 26, 0.5);
        opacity: 0;
        transition: opacity 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .insta-tile:hover .insta-overlay {
        opacity: 1;
      }

      .insta-view-all:hover {
        color: var(--deep-warm);
        transform: translateX(4px);
      }

      @media (max-width: 767px) {
        .insta-grid {
          grid-template-columns: repeat(2, 1fr) !important;
        }
      }
    </style>
  `;
}
