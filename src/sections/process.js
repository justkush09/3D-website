import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initProcess() {
  const section = document.getElementById('process');
  if (!section) return;

  const stepsData = [
    {
      num: "01",
      title: "Discovery & Brief",
      desc: "In-depth spatial consultation to understand your lifestyle, aesthetic aspirations, and budget goals."
    },
    {
      num: "02",
      title: "Concept Design",
      desc: "Spatial layout development, 3D architectural renderings, and bespoke material mood boards."
    },
    {
      num: "03",
      title: "Material Sourcing",
      desc: "Curating fine textiles, custom Italian joinery, rare marbles, and artisan lighting fixtures."
    },
    {
      num: "04",
      title: "Final Delivery",
      desc: "White-glove installation, acoustic calibration, and turnkey styling for immediate occupancy."
    }
  ];

  const stepsHtml = stepsData
    .map(step => `
      <div class="process-step-item">
        <div class="process-step-circle">
          <span style="font-family: var(--font-display); font-size: 20px; color: #C9A96E; font-weight: 400;">
            ${step.num}
          </span>
        </div>
        <h3 style="font-family: var(--font-display); font-size: 22px; color: #FFFFFF; font-weight: 400; margin-bottom: 8px; line-height: 1.2;">
          ${step.title}
        </h3>
        <p style="font-family: var(--font-body); font-size: 14px; color: rgba(255, 255, 255, 0.6); font-weight: 300; line-height: 1.5; margin: 0;">
          ${step.desc}
        </p>
      </div>
    `)
    .join('');

  section.innerHTML = `
    <div class="process-section-wrapper" style="background-color: #1A1A1A; padding: 80px 20px; width: 100%; box-sizing: border-box;">
      <div style="max-width: 1200px; margin: 0 auto;">
        
        <!-- Centered Section Header -->
        <div style="text-align: center; max-width: 600px; margin: 0 auto 60px;">
          <p style="font-family: var(--font-body); font-size: 10px; font-weight: 500; color: #C9A96E; letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 12px;">
            HOW WE WORK
          </p>
          <h2 style="font-family: var(--font-display); font-size: clamp(2rem, 4vw, 3rem); color: #FFFFFF; font-weight: 400; line-height: 1.1; margin: 0;">
            THE PROCESS
          </h2>
        </div>

        <!-- Steps Grid Container with Connecting Line -->
        <div class="process-steps-container">
          
          <!-- Thin Horizontal Gold Connecting Line (Desktop Only) -->
          <div class="process-connecting-line"></div>

          <!-- 4 Step Items -->
          ${stepsHtml}

        </div>

      </div>
    </div>

    <style>
      .process-steps-container {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 32px;
        position: relative;
        padding: 0 10px;
      }

      .process-connecting-line {
        position: absolute;
        top: 24px;
        left: 60px;
        right: 60px;
        height: 1px;
        background: rgba(201, 169, 110, 0.3);
        z-index: 1;
        pointer-events: none;
      }

      .process-step-item {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        position: relative;
        z-index: 2;
      }

      .process-step-circle {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        border: 1px solid #C9A96E;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: #1A1A1A;
        z-index: 2;
        margin-bottom: 24px;
        transition: border-color 0.3s ease, transform 0.3s ease, background-color 0.3s ease;
      }

      .process-step-item:hover .process-step-circle {
        border-color: #FFFFFF;
        background-color: #262420;
        transform: scale(1.08);
      }

      @media (max-width: 767px) {
        .process-steps-container {
          grid-template-columns: 1fr !important;
          gap: 40px !important;
        }
        .process-connecting-line {
          display: none !important;
        }
        .process-step-item {
          align-items: center !important;
          text-align: center !important;
        }
      }
    </style>
  `;

  // Staggered GSAP ScrollTrigger Entrance Animation
  const steps = section.querySelectorAll('.process-step-item');
  if (steps.length > 0) {
    gsap.from(steps, {
      opacity: 0,
      x: -20,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 75%'
      }
    });
  }
}
