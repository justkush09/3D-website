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
    .map((step, idx) => `
      <div class="process-step-item reveal-init" style="transition-delay: ${idx * 160 + 200}ms;">
        <div class="process-step-circle reveal-scale" style="transition-delay: ${idx * 160 + 250}ms;">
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
    <div class="process-section-wrapper" style="background-color: #1A1A1A; padding: 90px 20px 105px; width: 100%; box-sizing: border-box;">
      <div style="max-width: 1200px; margin: 0 auto;">
        
        <!-- Centered Section Header -->
        <div style="text-align: center; max-width: 600px; margin: 0 auto 64px; display: flex; flex-direction: column; align-items: center;">
          <p class="reveal-init" style="font-family: var(--font-body); font-size: 10px; font-weight: 500; color: #C9A96E; letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 12px;">
            HOW WE WORK
          </p>
          <h2 class="mask-reveal-block" style="font-family: var(--font-display); font-size: clamp(2rem, 4vw, 3.2rem); color: #FFFFFF; font-weight: 400; line-height: 1.1; margin: 0;">
            <span class="mask-reveal-text">THE PROCESS</span>
          </h2>
          <div class="line-draw-x" style="width: 50px; height: 2px; background: #C9A96E; margin: 12px auto 0;"></div>
        </div>

        <!-- Steps Grid Container with Connecting Line -->
        <div class="process-steps-container">
          
          <!-- Thin Horizontal Gold Connecting Line (Left-to-Right Draw) -->
          <div class="process-connecting-line line-draw-x" style="transition-delay: 0.15s;"></div>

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
        background: rgba(201, 169, 110, 0.4);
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
        transition: border-color 0.3s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.3s ease;
      }

      .process-step-item:hover .process-step-circle {
        border-color: #FFFFFF;
        background-color: #262420;
        transform: scale(1.12);
        box-shadow: 0 4px 18px rgba(201, 169, 110, 0.3);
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
}
