import gsap from 'gsap';

export function initBrandStatement() {
  const section = document.getElementById('brand-statement');
  if (!section) return;

  section.innerHTML = `
    <div class="brand-statement-wrapper" style="background-color: var(--warm-ivory); padding: 120px 60px; box-sizing: border-box; color: var(--charcoal); text-align: center;">
      <div class="brand-statement-content" style="max-width: 840px; margin: 0 auto; display: flex; flex-direction: column; align-items: center;">
        
        <span style="font-family: var(--font-body); font-size: 11px; font-weight: 600; color: var(--terracotta); letter-spacing: 0.22em; text-transform: uppercase; margin-bottom: 24px;">
          OUR PHILOSOPHY
        </span>

        <h2 class="brand-statement-heading" style="font-family: var(--font-display); font-weight: 400; color: var(--charcoal); line-height: 1.15; margin-bottom: 36px; max-width: 24ch;">
          Your home doesn't need more things.<br/>It needs more intention.
        </h2>

        <div style="width: 40px; height: 1px; background-color: var(--terracotta); opacity: 0.4; margin-bottom: 36px;"></div>

        <div class="brand-statement-body" style="font-family: var(--font-body); font-size: 18px; line-height: 1.8; color: var(--muted-text); font-weight: 300; max-width: 680px; display: flex; flex-direction: column; gap: 20px;">
          <p style="margin: 0;">
            Indian Minimalist was born from a passion for spaces that feel quiet, intentional, and deeply personal. We blend contemporary minimalist principles with rich Indian textures, warm natural woods, and thoughtful spatial flow.
          </p>
          <p style="margin: 0;">
            Renter-friendly, nature-inspired, and timeless—every home we style is crafted around how you live, what you love, and what makes a space truly feel like home.
          </p>
        </div>

        <div class="brand-statement-author" style="margin-top: 48px; font-family: var(--font-body); font-size: 13px; color: var(--charcoal); letter-spacing: 0.08em; font-weight: 500;">
          Mukta &nbsp;&middot;&nbsp; Creator &amp; Interior Stylist, <span style="color: var(--terracotta);">@indian.minimalist</span>
        </div>

      </div>
    </div>

    <style>
      .brand-statement-heading {
        font-size: 52px;
      }
      @media (max-width: 991px) {
        .brand-statement-wrapper {
          padding: 80px 30px !important;
        }
        .brand-statement-heading {
          font-size: 38px !important;
        }
        .brand-statement-body {
          font-size: 16px !important;
        }
      }
      @media (max-width: 767px) {
        .brand-statement-heading {
          font-size: 30px !important;
        }
      }
    </style>
  `;

  // GSAP ScrollTrigger Entrance Animation
  const content = section.querySelector('.brand-statement-content');
  if (content) {
    gsap.from(content, {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 75%'
      }
    });
  }
}
