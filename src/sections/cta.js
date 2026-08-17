import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initCta() {
  const section = document.getElementById('cta');
  if (!section) return;

  section.innerHTML = `
    <div class="cta-section-wrapper" style="min-height: 65vh; display: flex; align-items: center; justify-content: center; padding: 80px 20px; box-sizing: border-box; text-align: center; position: relative; background: radial-gradient(circle at 50% 50%, rgba(200, 109, 81, 0.12) 0%, rgba(0, 0, 0, 0) 70%), var(--deep-forest); overflow: hidden;">
      
      <div class="cta-content-block" style="max-width: 760px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative; z-index: 2;">
        
        <p style="font-family: var(--font-body); font-size: 11px; font-weight: 600; color: var(--terracotta); letter-spacing: 0.22em; text-transform: uppercase; margin-bottom: 16px;">
          START YOUR TRANSFORMATION
        </p>

        <h2 class="cta-headline" style="font-family: var(--font-display); color: #FFFFFF; font-weight: 400; line-height: 1.05; margin-bottom: 20px;">
          READY TO MAKE YOUR SPACE FEEL LIKE YOU?
        </h2>

        <p style="font-family: var(--font-body); font-size: 17px; color: rgba(255, 255, 255, 0.8); font-weight: 300; line-height: 1.6; margin-bottom: 40px; max-width: 620px;">
          Book a 30-minute consultation with Mukta to discuss your home, your vision, and custom interior direction.
        </p>

        <!-- Two CTA Buttons Side by Side -->
        <div class="cta-buttons-wrap">
          <a href="#cta" class="cta-btn-primary btn-open-consultation">
            START YOUR CONSULTATION
          </a>
          <a href="#portfolio" class="cta-btn-secondary">
            EXPLORE OUR WORK &rarr;
          </a>
        </div>

      </div>

    </div>

    <style>
      .cta-headline {
        font-size: 60px;
      }

      .cta-buttons-wrap {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 24px;
      }

      .cta-btn-primary {
        background-color: #C9A96E;
        color: #FFFFFF;
        font-family: var(--font-body);
        font-size: 18px;
        font-weight: 500;
        padding: 16px 36px;
        border-radius: 2px;
        text-decoration: none;
        border: none;
        transition: background-color 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        white-space: nowrap;
      }

      .cta-btn-primary:hover {
        background-color: #B8954A;
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(201, 169, 110, 0.3);
      }

      .cta-btn-secondary {
        background-color: transparent;
        border: 1px solid #C9A96E;
        color: #C9A96E;
        font-family: var(--font-body);
        font-size: 18px;
        font-weight: 500;
        padding: 16px 36px;
        border-radius: 2px;
        text-decoration: none;
        transition: all 0.3s ease;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        white-space: nowrap;
      }

      .cta-btn-secondary:hover {
        background-color: #FFFFFF;
        color: #1A1A1A;
        border-color: #FFFFFF;
        transform: translateY(-2px);
      }

      @media (max-width: 767px) {
        .cta-headline {
          font-size: 36px !important;
        }
        .cta-buttons-wrap {
          flex-direction: column !important;
          gap: 16px !important;
          width: 100% !important;
        }
        .cta-btn-primary, .cta-btn-secondary {
          width: 100% !important;
          box-sizing: border-box !important;
        }
      }
    </style>
  `;

  // GSAP Scale-Fade Entrance Animation
  const contentBlock = section.querySelector('.cta-content-block');
  if (contentBlock) {
    gsap.from(contentBlock, {
      opacity: 0,
      scale: 0.96,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 70%'
      }
    });
  }
}
