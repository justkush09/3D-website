export function initTrustBar() {
  const section = document.getElementById('trust-bar');
  if (!section) return;

  const publications = [
    "ELLE DECOR",
    "ARCHITECTURAL DIGEST",
    "ID AWARDS 2024",
    "DESIGN WEEK",
    "DESIGNLINES",
    "BETTER HOMES",
    "FHM DESIGN",
    "DEZEEN",
    "WALLPAPER*"
  ];

  // Render 2 identical badge tracks side-by-side for a 100% seamless infinite loop
  const badgeListHtml = publications
    .map(name => `
      <div class="trust-badge" style="display: inline-flex; align-items: center; justify-content: center; padding: 6px 14px; border: 1px solid rgba(26, 26, 26, 0.12); border-radius: 4px; background-color: rgba(255, 255, 255, 0.7); font-family: var(--font-body); font-size: 11px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: var(--charcoal); white-space: nowrap; transition: border-color 0.3s ease, background-color 0.3s ease;">
        ${name}
      </div>
    `)
    .join('');

  section.innerHTML = `
    <div class="trust-bar-container" style="width: 100%; min-height: 110px; background-color: #FAF7F2; border-top: 1px solid rgba(201, 169, 110, 0.25); border-bottom: 1px solid rgba(201, 169, 110, 0.25); display: flex; flex-direction: column; justify-content: center; padding: 16px 0; overflow: hidden; position: relative; box-sizing: border-box;">
      
      <!-- Small Centered Label -->
      <div style="text-align: center; margin-bottom: 12px;">
        <span style="font-family: var(--font-body); font-size: 10px; font-weight: 500; letter-spacing: 0.2em; text-transform: uppercase; color: var(--text-muted); opacity: 0.85;">
          AS RECOGNISED BY
        </span>
      </div>

      <!-- Marquee Wrapper & Sliding Track -->
      <div class="trust-marquee-wrapper" style="width: 100%; overflow: hidden; position: relative; display: flex;">
        <div class="trust-marquee-track" style="display: flex; gap: 24px; width: max-content; animation: marqueeSlideLeft 30s linear infinite;">
          <!-- Set 1 -->
          ${badgeListHtml}
          <!-- Set 2 (Seamless Loop Duplicate) -->
          ${badgeListHtml}
        </div>
      </div>
    </div>

    <style>
      .trust-marquee-wrapper:hover .trust-marquee-track {
        animation-play-state: paused;
      }

      .trust-badge:hover {
        border-color: var(--gold);
        background-color: var(--white);
      }

      @keyframes marqueeSlideLeft {
        0% {
          transform: translateX(0);
        }
        100% {
          transform: translateX(-50%);
        }
      }
    </style>
  `;
}
