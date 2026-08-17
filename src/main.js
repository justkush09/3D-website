import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './styles/main.css';

import { initHero } from './sections/hero.js';
import { initTrustBar } from './sections/trust-bar.js';
import { initBrandStatement } from './sections/brand-statement.js';
import { initBeforeAfter } from './sections/before-after.js';
import { initServices } from './sections/services.js';
import { initInteriorTour } from './sections/interior-tour.js';
import { initPortfolio } from './sections/portfolio.js';
import { renderProjectCaseStudy } from './sections/project-case-study.js';
import { initProcess } from './sections/process.js';
import { initTestimonials } from './sections/testimonials.js';
import { initMarquee } from './sections/marquee.js';
import { initInstagram } from './sections/instagram.js';
import { initCta } from './sections/cta.js';
import { initFooter } from './sections/footer.js';
import { initConsultationModal } from './sections/consultation-modal.js';
import { initAdminDashboard } from './sections/admin-dashboard.js';

// Route Handler for /projects/[slug] case study routing
function initProjectRouter() {
  const checkRoute = () => {
    const path = window.location.pathname;
    const match = path.match(/\/projects\/([a-z0-9-]+)/i);
    const overlay = document.getElementById('project-case-study-overlay');

    if (match && match[1]) {
      renderProjectCaseStudy(match[1]);
    } else if (overlay) {
      overlay.style.display = 'none';
    }
  };

  window.addEventListener('popstate', checkRoute);
  checkRoute();
}

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Fixed Navigation Scroll Listener (>80px toggles scrolled state)
function initNavigationScroll() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;

  const onScroll = () => {
    if (window.scrollY > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Check initial scroll position
}

// Minimal Loading Overlay handling
function initLoader() {
  const loaderOverlay = document.getElementById('loader-overlay');
  const loaderBar = document.getElementById('loader-bar');
  let isHidden = false;

  const hideLoader = () => {
    if (isHidden) return;
    isHidden = true;
    if (loaderBar) loaderBar.style.width = '100%';
    setTimeout(() => {
      if (loaderOverlay) loaderOverlay.classList.add('hidden');
    }, 400);
  };

  // Simulate smooth loading progress for initial frame buffer
  let progress = 0;
  const progressInterval = setInterval(() => {
    if (progress < 90) {
      progress += Math.random() * 20;
      if (loaderBar) loaderBar.style.width = `${Math.min(90, progress)}%`;
    }
  }, 100);

  // Fallback safety hide after 2.5 seconds max
  setTimeout(() => {
    clearInterval(progressInterval);
    hideLoader();
  }, 2500);

  return {
    onFirstFrameReady: () => {
      clearInterval(progressInterval);
      hideLoader();
    }
  };
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  const loader = initLoader();
  initNavigationScroll();

  // Initialize all scaffolded sections in order
  initHero(loader.onFirstFrameReady);
  initTrustBar();
  initBrandStatement();
  initBeforeAfter();
  initServices();
  initInteriorTour();
  initPortfolio();
  initProjectRouter();
  initProcess();
  initTestimonials();
  initMarquee();
  initInstagram();
  initCta();
  initFooter();
  initConsultationModal();
  initAdminDashboard();

  // Refresh ScrollTrigger after section rendering
  ScrollTrigger.refresh();
});
