import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initServices() {
  const section = document.getElementById('services');
  if (!section) return;

  const servicesData = [
    {
      title: "Residential Design",
      description: "Comprehensive interior planning and bespoke architectural layouts tailored for luxury living spaces and private residences.",
      iconSvg: `
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C9A96E" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 34V16L20 6L34 16V34H6Z"></path>
          <path d="M14 34V22H26V34"></path>
          <path d="M20 6V12"></path>
        </svg>
      `
    },
    {
      title: "Commercial Spaces",
      description: "High-end retail, hospitality, and corporate office interior environments engineered for brand resonance and spatial flow.",
      iconSvg: `
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C9A96E" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <rect x="8" y="6" width="24" height="28" rx="1"></rect>
          <path d="M14 12H18"></path>
          <path d="M22 12H26"></path>
          <path d="M14 18H18"></path>
          <path d="M22 18H26"></path>
          <path d="M14 24H18"></path>
          <path d="M22 24H26"></path>
          <path d="M16 34V28H24V34"></path>
        </svg>
      `
    },
    {
      title: "Furniture & Styling",
      description: "Curated vintage sourcing, custom Italian millwork, and master artisanal furniture curation for refined spatial harmony.",
      iconSvg: `
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C9A96E" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M8 22V14C8 11.7909 9.79086 10 12 10H28C30.2091 10 32 11.7909 32 14V22"></path>
          <path d="M6 22H34V26C34 27.1046 33.1046 28 32 28H8C6.89543 28 6 27.1046 6 26V22Z"></path>
          <path d="M10 28V34"></path>
          <path d="M30 28V34"></path>
        </svg>
      `
    },
    {
      title: "3D Visualization",
      description: "Photorealistic 3D architectural rendering and spatial walkthroughs to visualize lighting, textures, and finishes before construction.",
      iconSvg: `
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C9A96E" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 6L32 13V27L20 34L8 27V13L20 6Z"></path>
          <path d="M20 6V20"></path>
          <path d="M32 13L20 20L8 13"></path>
          <path d="M20 20L32 27"></path>
          <path d="M20 20L8 27"></path>
        </svg>
      `
    }
  ];

  const cardsHtml = servicesData
    .map(service => `
      <div class="service-card">
        <div class="service-icon-wrap" style="margin-bottom: 24px;">
          ${service.iconSvg}
        </div>
        <h3 class="service-card-title" style="font-family: var(--font-display); font-size: 22px; color: #1A1A1A; font-weight: 400; margin-bottom: 12px; line-height: 1.2;">
          ${service.title}
        </h3>
        <p class="service-card-desc" style="font-family: var(--font-body); font-size: 15px; color: var(--text-muted); font-weight: 300; line-height: 1.6; margin-bottom: 24px;">
          ${service.description}
        </p>
        <a href="#cta" class="service-card-link" style="display: inline-flex; align-items: center; gap: 6px; color: #C9A96E; font-family: var(--font-body); font-size: 13px; font-weight: 500; text-decoration: none; transition: color 0.2s ease, transform 0.2s ease;">
          Learn more &rarr;
        </a>
      </div>
    `)
    .join('');

  section.innerHTML = `
    <div class="services-section-wrapper" style="background-color: #FAF7F2; padding: 80px 20px 100px; width: 100%; box-sizing: border-box;">
      <div style="max-width: 1200px; margin: 0 auto;">
        
        <!-- Centered Section Header -->
        <div style="text-align: center; max-width: 700px; margin: 0 auto;">
          <p style="font-family: var(--font-body); font-size: 10px; font-weight: 500; color: #C9A96E; letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 12px;">
            WHAT WE OFFER
          </p>
          <h2 style="font-family: var(--font-display); font-size: clamp(2rem, 4vw, 3rem); color: #1A1A1A; font-weight: 400; line-height: 1.1; margin: 0;">
            OUR EXPERTISE
          </h2>
        </div>

        <!-- 4-Card Grid -->
        <div class="services-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 40px; margin-top: 60px;">
          ${cardsHtml}
        </div>

      </div>
    </div>

    <style>
      .service-card {
        background-color: #FFFFFF;
        border: 1px solid rgba(201, 169, 110, 0.4);
        border-radius: 2px;
        padding: 40px;
        box-shadow: 0 2px 20px rgba(0, 0, 0, 0.06);
        transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }

      .service-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
        border-color: #C9A96E;
      }

      .service-card-link:hover {
        color: var(--deep-warm);
        transform: translateX(4px);
      }

      @media (max-width: 767px) {
        .services-grid {
          grid-template-columns: 1fr !important;
          gap: 24px !important;
          margin-top: 40px !important;
        }
        .service-card {
          padding: 28px !important;
        }
      }
    </style>
  `;

  // Staggered GSAP fade-up animation on scroll
  const cards = section.querySelectorAll('.service-card');
  if (cards.length > 0) {
    gsap.from(cards, {
      opacity: 0,
      y: 30,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%'
      }
    });
  }
}
