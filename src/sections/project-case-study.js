import { projectsData, getProjectBySlug } from '../data/projectsData.js';

export function renderProjectCaseStudy(slug) {
  const container = document.getElementById('project-case-study-overlay');
  if (!container) return;

  const project = getProjectBySlug(slug);
  if (!project) {
    container.style.display = 'none';
    return;
  }

  // Determine prev and next project indices
  const currentIndex = projectsData.findIndex((p) => p.slug === slug);
  const prevProject = projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  // Build Room-by-Room HTML with immediate 'revealed' class
  const roomsHtml = project.rooms
    .map(
      (room, idx) => `
      <div class="cs-room-card revealed" style="transition-delay: ${idx * 120}ms;">
        <div class="cs-room-img-wrap">
          <img src="${room.image}" alt="${room.title} - ${project.title}" class="cs-room-img" />
          <div class="cs-room-tag">${room.title}</div>
        </div>
        <div class="cs-room-info">
          <h4 class="cs-room-title">${room.title}</h4>
          <p class="cs-room-intent"><strong>Design Intent:</strong> "${room.designIntent}"</p>
          <div class="cs-room-elements">
            <span class="cs-element-label">Key Elements:</span>
            <ul class="cs-element-list">
              ${room.keyElements.map((el) => `<li><span class="cs-bullet">•</span> ${el}</li>`).join('')}
            </ul>
          </div>
          <p class="cs-room-desc">${room.description}</p>
        </div>
      </div>
    `
    )
    .join('');

  // Build Gallery HTML
  const galleryHtml = project.gallery
    .map(
      (item, idx) => `
      <div class="cs-gallery-item ${idx % 3 === 0 ? 'cs-gallery-wide' : ''}" data-index="${idx}">
        <img src="${item.url}" alt="${item.caption}" class="cs-gallery-img" />
        <div class="cs-gallery-overlay">
          <span class="cs-gallery-caption">${item.caption}</span>
          <span class="cs-gallery-expand">Expand ↗</span>
        </div>
      </div>
    `
    )
    .join('');

  // Build Material Badges
  const materialsHtml = project.designConcept.materials
    .map((mat) => `<span class="cs-mat-badge">${mat}</span>`)
    .join('');

  // Build Brief Badges
  const requirementsHtml = project.brief.requirements
    .map((req) => `<li class="cs-req-item"><span class="cs-req-check">✓</span> ${req}</li>`)
    .join('');

  // Build Timeline HTML
  const processHtml = project.process
    .map(
      (proc) => `
      <div class="cs-process-step">
        <div class="cs-step-num">${proc.step}</div>
        <h4 class="cs-step-title">${proc.title}</h4>
        <p class="cs-step-desc">${proc.desc}</p>
      </div>
    `
    )
    .join('');

  container.innerHTML = `
    <div class="cs-page-wrapper">
      
      <!-- Top Fixed Header -->
      <nav class="cs-nav">
        <button class="cs-back-btn" id="cs-back-btn" aria-label="Back to selected projects">
          <span class="cs-back-arrow">&larr;</span> BACK TO PROJECTS
        </button>
        <div class="cs-nav-brand">INDIAN MINIMALIST</div>
        <button class="cs-cta-btn btn-open-consultation">
          START CONSULTATION &rarr;
        </button>
      </nav>

      <!-- SECTION 01 — HERO -->
      <header class="cs-hero">
        <div class="cs-hero-bg-wrap">
          <img src="${project.heroImage}" alt="${project.title}" class="cs-hero-bg" />
          <div class="cs-hero-scrim"></div>
        </div>

        <div class="cs-hero-content">
          <div class="cs-hero-meta-top">
            <span class="cs-concept-tag">${project.isConceptProject ? 'CONCEPT PROJECT' : 'COMPLETED RESIDENCE'}</span>
            <span class="cs-counter">${project.id} / 04</span>
          </div>

          <h1 class="cs-hero-title">${project.title}</h1>
          <p class="cs-hero-tagline">"${project.tagline}"</p>

          <div class="cs-hero-meta-bottom">
            <span>${project.category}</span>
            <span class="cs-dot">•</span>
            <span>${project.location}</span>
            <span class="cs-dot">•</span>
            <span>${project.area}</span>
          </div>

          <div class="cs-hero-nav">
            <button class="cs-nav-prev" data-slug="${prevProject.slug}">
              &larr; Previous Project (${prevProject.title})
            </button>
            <button class="cs-nav-next" data-slug="${nextProject.slug}">
              Next Project (${nextProject.title}) &rarr;
            </button>
          </div>
        </div>
      </header>

      <!-- SECTION 02 — THE PROJECT OVERVIEW -->
      <section class="cs-section cs-overview-section">
        <div class="cs-container">
          <div class="cs-grid-2">
            <div>
              <p class="cs-eyebrow">OVERVIEW</p>
              <h2 class="cs-section-title">THE PROJECT</h2>
              <div class="cs-gold-line"></div>
              <p class="cs-overview-text">${project.overview}</p>
            </div>

            <div class="cs-meta-grid">
              <div class="cs-meta-box">
                <span class="cs-meta-label">LOCATION</span>
                <span class="cs-meta-val">${project.location}</span>
              </div>
              <div class="cs-meta-box">
                <span class="cs-meta-label">PROJECT TYPE</span>
                <span class="cs-meta-val">${project.projectType}</span>
              </div>
              <div class="cs-meta-box">
                <span class="cs-meta-label">AREA</span>
                <span class="cs-meta-val">${project.area}</span>
              </div>
              <div class="cs-meta-box">
                <span class="cs-meta-label">DESIGN STYLE</span>
                <span class="cs-meta-val">${project.style}</span>
              </div>
              <div class="cs-meta-box cs-meta-full">
                <span class="cs-meta-label">SCOPE</span>
                <span class="cs-meta-val">${project.scope}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 03 — THE BRIEF -->
      <section class="cs-section cs-brief-section">
        <div class="cs-container">
          <p class="cs-eyebrow">REQUIREMENTS</p>
          <h2 class="cs-section-title">THE BRIEF</h2>
          <div class="cs-gold-line"></div>
          <p class="cs-brief-summary">"${project.brief.summary}"</p>
          
          <ul class="cs-req-grid">
            ${requirementsHtml}
          </ul>
        </div>
      </section>

      <!-- SECTION 04 — DESIGN CONCEPT & MATERIALS -->
      <section class="cs-section cs-concept-section">
        <div class="cs-container">
          <p class="cs-eyebrow">PALETTE & MATERIALITY</p>
          <h2 class="cs-section-title">THE DESIGN</h2>
          <div class="cs-gold-line"></div>
          <p class="cs-concept-summary">${project.designConcept.summary}</p>
          <div class="cs-mat-wrap">
            ${materialsHtml}
          </div>
        </div>
      </section>

      <!-- SECTION 05 — ROOM-BY-ROOM CASE STUDY -->
      <section class="cs-section cs-rooms-section">
        <div class="cs-container">
          <p class="cs-eyebrow">INTERIOR ARCHITECTURE</p>
          <h2 class="cs-section-title">ROOM-BY-ROOM CASE STUDY</h2>
          <div class="cs-gold-line"></div>
          <div class="cs-rooms-grid">
            ${roomsHtml}
          </div>
        </div>
      </section>

      <!-- SECTION 06 — INTERACTIVE BEFORE / AFTER SLIDER -->
      <section class="cs-section cs-ba-section">
        <div class="cs-container">
          <p class="cs-eyebrow">BEFORE & AFTER</p>
          <h2 class="cs-section-title">TRANSFORMATION COMPARISON</h2>
          <div class="cs-gold-line"></div>
          <p class="cs-ba-caption">${project.beforeAfter.caption}</p>

          <div class="cs-ba-slider-container" id="cs-ba-slider">
            <img src="${project.beforeAfter.beforeImage}" class="cs-ba-img cs-ba-before" alt="Before redesign" />
            <div class="cs-ba-after-wrap" id="cs-ba-after-wrap">
              <img src="${project.beforeAfter.afterImage}" class="cs-ba-img cs-ba-after" alt="After redesign" />
            </div>
            <div class="cs-ba-label cs-ba-label-l">BEFORE</div>
            <div class="cs-ba-label cs-ba-label-r">AFTER</div>
            <div class="cs-ba-handle-line" id="cs-ba-line">
              <div class="cs-ba-handle-btn" id="cs-ba-handle">
                <span>&larr;&rarr;</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 07 — FULL PROJECT GALLERY -->
      <section class="cs-section cs-gallery-section">
        <div class="cs-container">
          <p class="cs-eyebrow">PHOTOGRAPHY</p>
          <h2 class="cs-section-title">PROJECT GALLERY</h2>
          <div class="cs-gold-line"></div>
          <div class="cs-gallery-grid">
            ${galleryHtml}
          </div>
        </div>
      </section>

      <!-- SECTION 08 — DESIGN PROCESS -->
      <section class="cs-section cs-process-section">
        <div class="cs-container">
          <p class="cs-eyebrow">METHODOLOGY</p>
          <h2 class="cs-section-title">THE PROCESS</h2>
          <div class="cs-gold-line"></div>
          <div class="cs-process-grid">
            ${processHtml}
          </div>
        </div>
      </section>

      <!-- SECTION 09 — PROJECT METRICS -->
      <section class="cs-section cs-metrics-section">
        <div class="cs-container">
          <div class="cs-metrics-grid">
            <div class="cs-metric-box">
              <span class="cs-metric-num">${project.metrics.sqft}</span>
              <span class="cs-metric-lbl">SQ.FT TOTAL AREA</span>
            </div>
            <div class="cs-metric-box">
              <span class="cs-metric-num">${project.metrics.spaces}</span>
              <span class="cs-metric-lbl">DESIGNED SPACES</span>
            </div>
            <div class="cs-metric-box">
              <span class="cs-metric-num">${project.metrics.weeks}</span>
              <span class="cs-metric-lbl">WEEKS TIMELINE</span>
            </div>
            <div class="cs-metric-box">
              <span class="cs-metric-num">${project.metrics.residence}</span>
              <span class="cs-metric-lbl">COMPLETE RESIDENCE</span>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 10 — PREVIOUS / NEXT FOOTER NAV -->
      <section class="cs-section cs-footer-nav-section">
        <div class="cs-container">
          <div class="cs-footer-nav-grid">
            <button class="cs-footer-nav-card cs-nav-prev" data-slug="${prevProject.slug}">
              <span class="cs-fnav-lbl">&larr; PREVIOUS PROJECT</span>
              <span class="cs-fnav-title">${prevProject.title}</span>
              <span class="cs-fnav-sub">${prevProject.location}</span>
            </button>
            <button class="cs-footer-nav-card cs-nav-next" data-slug="${nextProject.slug}">
              <span class="cs-fnav-lbl">NEXT PROJECT &rarr;</span>
              <span class="cs-fnav-title">${nextProject.title}</span>
              <span class="cs-fnav-sub">${nextProject.location}</span>
            </button>
          </div>
        </div>
      </section>

      <!-- SECTION 11 — FINAL CONSULTATION CTA -->
      <section class="cs-section cs-cta-section">
        <div class="cs-container text-center">
          <p class="cs-eyebrow">START YOUR JOURNEY</p>
          <h2 class="cs-cta-title">HAVE A SPACE IN MIND?</h2>
          <p class="cs-cta-sub">"Let's create something considered."</p>
          <button class="cs-cta-main-btn btn-open-consultation">
            START A CONSULTATION &rarr;
          </button>
        </div>
      </section>

    </div>

    <!-- FULLSCREEN LIGHTBOX -->
    <div class="cs-lightbox" id="cs-lightbox" role="dialog" aria-modal="true">
      <button class="cs-lb-close" id="cs-lb-close" aria-label="Close lightbox">&times;</button>
      <button class="cs-lb-prev" id="cs-lb-prev" aria-label="Previous image">&larr;</button>
      <button class="cs-lb-next" id="cs-lb-next" aria-label="Next image">&rarr;</button>
      <div class="cs-lb-content">
        <img src="" alt="" id="cs-lb-img" />
        <p class="cs-lb-caption" id="cs-lb-caption"></p>
      </div>
    </div>

    <style>
      #project-case-study-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background-color: #FAF8F5;
        z-index: 9999;
        overflow-y: auto;
        overflow-x: hidden;
        -webkit-overflow-scrolling: touch;
      }

      .cs-page-wrapper {
        background-color: #FAF8F5;
        color: #1A1A1A;
        font-family: var(--font-body, 'Inter', sans-serif);
      }

      /* Navigation Header */
      .cs-nav {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 76px;
        padding: 0 40px;
        background: rgba(250, 248, 245, 0.92);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        display: flex;
        align-items: center;
        justify-content: space-between;
        z-index: 1000;
        border-bottom: 1px solid rgba(201, 169, 110, 0.2);
      }

      .cs-back-btn {
        background: none;
        border: none;
        font-family: var(--font-body);
        font-size: 11px;
        font-weight: 600;
        color: #1A1A1A;
        letter-spacing: 0.18em;
        cursor: pointer;
        transition: color 0.2s ease;
      }
      .cs-back-btn:hover { color: #C9A96E; }

      .cs-nav-brand {
        font-family: var(--font-display);
        font-size: 16px;
        letter-spacing: 0.15em;
        font-weight: 500;
        color: #1A1A1A;
      }

      .cs-cta-btn {
        background: #1A1A1A;
        color: #FAF8F5;
        border: 1px solid #1A1A1A;
        padding: 10px 20px;
        font-family: var(--font-body);
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.16em;
        border-radius: 4px;
        cursor: pointer;
        transition: background 0.3s ease, border-color 0.3s ease, color 0.3s ease;
      }
      .cs-cta-btn:hover {
        background: #C9A96E;
        border-color: #C9A96E;
        color: #1A1A1A;
      }

      /* Hero Section */
      .cs-hero {
        position: relative;
        width: 100%;
        min-height: 90vh;
        display: flex;
        align-items: flex-end;
        padding: 140px 60px 80px;
        box-sizing: border-box;
      }

      .cs-hero-bg-wrap {
        position: absolute;
        top: 0; left: 0; width: 100%; height: 100%;
        overflow: hidden;
        z-index: 1;
      }

      .cs-hero-bg {
        width: 100%; height: 100%;
        object-fit: cover;
        object-position: center;
      }

      .cs-hero-scrim {
        position: absolute;
        top: 0; left: 0; width: 100%; height: 100%;
        background: linear-gradient(to top, rgba(26,26,26,0.92) 0%, rgba(26,26,26,0.45) 50%, rgba(26,26,26,0.2) 100%);
      }

      .cs-hero-content {
        position: relative;
        z-index: 2;
        max-width: 1200px;
        width: 100%;
        margin: 0 auto;
        color: #FFFFFF;
      }

      .cs-hero-meta-top {
        display: flex;
        align-items: center;
        gap: 16px;
        margin-bottom: 16px;
      }

      .cs-concept-tag {
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: #C9A96E;
        border: 1px solid #C9A96E;
        padding: 4px 12px;
        border-radius: 3px;
      }

      .cs-counter {
        font-family: var(--font-display);
        font-size: 18px;
        color: rgba(255,255,255,0.85);
      }

      .cs-hero-title {
        font-family: var(--font-display);
        font-size: clamp(2.8rem, 5.5vw, 4.8rem);
        font-weight: 400;
        line-height: 1.05;
        margin-bottom: 16px;
      }

      .cs-hero-tagline {
        font-family: var(--font-display);
        font-style: italic;
        font-size: clamp(1.2rem, 2.2vw, 1.8rem);
        color: rgba(255,255,255,0.9);
        margin-bottom: 24px;
        font-weight: 300;
      }

      .cs-hero-meta-bottom {
        font-size: 12px;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: rgba(255,255,255,0.8);
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 32px;
      }

      .cs-dot { color: #C9A96E; }

      .cs-hero-nav {
        display: flex;
        gap: 20px;
      }

      .cs-nav-prev, .cs-nav-next {
        background: rgba(255,255,255,0.12);
        border: 1px solid rgba(255,255,255,0.25);
        color: #FFFFFF;
        padding: 10px 18px;
        font-family: var(--font-body);
        font-size: 11px;
        letter-spacing: 0.1em;
        cursor: pointer;
        transition: background 0.3s ease, border-color 0.3s ease;
        border-radius: 4px;
      }
      .cs-nav-prev:hover, .cs-nav-next:hover {
        background: #C9A96E;
        border-color: #C9A96E;
        color: #1A1A1A;
      }

      /* Sections General */
      .cs-section {
        padding: 100px 40px;
        border-bottom: 1px solid rgba(201, 169, 110, 0.15);
      }

      .cs-container {
        max-width: 1200px;
        margin: 0 auto;
      }

      .cs-eyebrow {
        font-size: 11px;
        font-weight: 600;
        color: #C9A96E;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        margin-bottom: 8px;
      }

      .cs-section-title {
        font-family: var(--font-display);
        font-size: clamp(2rem, 3.8vw, 3rem);
        color: #1A1A1A;
        font-weight: 400;
        margin-bottom: 12px;
      }

      .cs-gold-line {
        width: 48px; height: 2px; background-color: #C9A96E; margin-bottom: 32px;
      }

      /* Overview Section */
      .cs-grid-2 {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 60px;
        align-items: start;
      }

      .cs-overview-text {
        font-size: 17px;
        line-height: 1.7;
        color: #4A4A4A;
        font-weight: 300;
      }

      .cs-meta-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        background: #FFFFFF;
        padding: 32px;
        border-radius: 6px;
        border: 1px solid rgba(201, 169, 110, 0.2);
        box-shadow: 0 10px 30px rgba(0,0,0,0.04);
      }

      .cs-meta-box {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      .cs-meta-full { grid-column: span 2; }

      .cs-meta-label {
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.18em;
        color: #C9A96E;
      }

      .cs-meta-val {
        font-size: 15px;
        color: #1A1A1A;
        font-weight: 500;
      }

      /* Brief Section */
      .cs-brief-summary {
        font-family: var(--font-display);
        font-style: italic;
        font-size: 22px;
        line-height: 1.5;
        color: #1A1A1A;
        margin-bottom: 32px;
        max-width: 800px;
      }

      .cs-req-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 16px;
        list-style: none;
        padding: 0;
      }

      .cs-req-item {
        background: #FFFFFF;
        padding: 16px 20px;
        border-radius: 4px;
        border: 1px solid rgba(201, 169, 110, 0.2);
        font-size: 14px;
        color: #333333;
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .cs-req-check { color: #C9A96E; font-weight: bold; }

      /* Concept Section */
      .cs-concept-summary {
        font-size: 18px;
        line-height: 1.6;
        color: #4A4A4A;
        margin-bottom: 24px;
        max-width: 840px;
      }

      .cs-mat-wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
      }

      .cs-mat-badge {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.16em;
        background: #1A1A1A;
        color: #FAF8F5;
        padding: 8px 16px;
        border-radius: 3px;
      }

      /* Room-by-Room Section */
      .cs-rooms-grid {
        display: flex;
        flex-direction: column;
        gap: 60px;
      }

      .cs-room-card {
        display: grid;
        grid-template-columns: 1.1fr 0.9fr;
        gap: 48px;
        background: #FFFFFF;
        border-radius: 8px;
        overflow: hidden;
        border: 1px solid rgba(201, 169, 110, 0.2);
        box-shadow: 0 12px 36px rgba(0,0,0,0.05);
      }

      .cs-room-card:nth-child(even) {
        grid-template-columns: 0.9fr 1.1fr;
      }
      .cs-room-card:nth-child(even) .cs-room-img-wrap {
        order: 2;
      }

      .cs-room-img-wrap {
        position: relative;
        aspect-ratio: 4 / 3;
        overflow: hidden;
      }

      .cs-room-img {
        width: 100%; height: 100%;
        object-fit: cover;
      }

      .cs-room-tag {
        position: absolute;
        top: 20px; left: 20px;
        background: rgba(26,26,26,0.85);
        color: #FFFFFF;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.18em;
        padding: 6px 14px;
        border-radius: 3px;
        border: 1px solid rgba(201,169,110,0.4);
      }

      .cs-room-info {
        padding: 40px;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }

      .cs-room-title {
        font-family: var(--font-display);
        font-size: 26px;
        margin-bottom: 12px;
        color: #1A1A1A;
      }

      .cs-room-intent {
        font-size: 15px;
        font-style: italic;
        color: #C9A96E;
        margin-bottom: 20px;
        line-height: 1.5;
      }

      .cs-room-elements {
        margin-bottom: 20px;
      }

      .cs-element-label {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.14em;
        color: #1A1A1A;
        display: block;
        margin-bottom: 8px;
      }

      .cs-element-list {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .cs-element-list li {
        font-size: 14px;
        color: #555555;
      }

      .cs-bullet { color: #C9A96E; margin-right: 6px; }

      .cs-room-desc {
        font-size: 14px;
        line-height: 1.6;
        color: #666666;
      }

      /* Before / After Slider Section */
      .cs-ba-caption {
        font-size: 15px;
        color: #666666;
        margin-bottom: 24px;
      }

      .cs-ba-slider-container {
        position: relative;
        width: 100%;
        aspect-ratio: 16 / 9;
        max-height: 650px;
        border-radius: 8px;
        overflow: hidden;
        background: #1A1A1A;
        cursor: ew-resize;
        user-select: none;
        box-shadow: 0 16px 48px rgba(0,0,0,0.12);
      }

      .cs-ba-img {
        position: absolute; top: 0; left: 0; width: 100%; height: 100%;
        object-fit: cover;
      }

      .cs-ba-after-wrap {
        position: absolute; top: 0; left: 0; width: 100%; height: 100%;
        overflow: hidden;
        clip-path: inset(0 0 0 50%);
        will-change: clip-path;
      }

      .cs-ba-label {
        position: absolute; top: 20px; z-index: 5;
        padding: 6px 14px; background: rgba(26,26,26,0.8);
        color: #FFF; font-size: 11px; font-weight: 600; letter-spacing: 0.16em;
        border: 1px solid rgba(201,169,110,0.4); border-radius: 3px;
      }
      .cs-ba-label-l { left: 20px; }
      .cs-ba-label-r { right: 20px; }

      .cs-ba-handle-line {
        position: absolute; top: 0; bottom: 0; left: 50%; width: 2px;
        background: #C9A96E; z-index: 10; pointer-events: none;
      }

      .cs-ba-handle-btn {
        position: absolute; top: 50%; left: 50%;
        transform: translate(-50%, -50%);
        width: 48px; height: 48px; border-radius: 50%;
        background: #1A1A1A; border: 2px solid #C9A96E;
        color: #C9A96E; display: flex; align-items: center; justify-content: center;
        font-size: 14px; font-weight: bold; box-shadow: 0 4px 16px rgba(0,0,0,0.4);
      }

      /* Gallery Section */
      .cs-gallery-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
      }

      .cs-gallery-item {
        position: relative;
        aspect-ratio: 4 / 3;
        border-radius: 6px;
        overflow: hidden;
        cursor: pointer;
      }

      .cs-gallery-wide {
        grid-column: span 2;
      }

      .cs-gallery-img {
        width: 100%; height: 100%;
        object-fit: cover;
        transition: transform 0.6s ease;
      }

      .cs-gallery-item:hover .cs-gallery-img {
        transform: scale(1.05);
      }

      .cs-gallery-overlay {
        position: absolute;
        top: 0; left: 0; width: 100%; height: 100%;
        background: linear-gradient(to top, rgba(26,26,26,0.85) 0%, transparent 60%);
        opacity: 0;
        transition: opacity 0.3s ease;
        padding: 24px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
      }

      .cs-gallery-item:hover .cs-gallery-overlay {
        opacity: 1;
      }

      .cs-gallery-caption {
        color: #FFFFFF; font-size: 14px; font-weight: 500; margin-bottom: 4px;
      }

      .cs-gallery-expand {
        color: #C9A96E; font-size: 11px; font-weight: 600; letter-spacing: 0.14em;
      }

      /* Process Section */
      .cs-process-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 24px;
      }

      .cs-process-step {
        background: #FFFFFF;
        padding: 32px 24px;
        border-radius: 6px;
        border: 1px solid rgba(201,169,110,0.2);
        box-shadow: 0 8px 24px rgba(0,0,0,0.03);
      }

      .cs-step-num {
        font-family: var(--font-display);
        font-size: 32px; color: #C9A96E; font-weight: 400; margin-bottom: 12px;
      }

      .cs-step-title {
        font-size: 13px; font-weight: 600; letter-spacing: 0.16em; color: #1A1A1A; margin-bottom: 8px;
      }

      .cs-step-desc {
        font-size: 13px; color: #666666; line-height: 1.5;
      }

      /* Metrics Section */
      .cs-metrics-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 24px;
        background: #1A1A1A;
        padding: 48px;
        border-radius: 8px;
        color: #FFFFFF;
      }

      .cs-metric-box {
        text-align: center;
      }

      .cs-metric-num {
        font-family: var(--font-display);
        font-size: clamp(2.5rem, 4vw, 3.5rem);
        color: #C9A96E;
        display: block;
        line-height: 1;
        margin-bottom: 8px;
      }

      .cs-metric-lbl {
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.18em;
        color: rgba(255,255,255,0.7);
      }

      /* Footer Navigation */
      .cs-footer-nav-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 24px;
      }

      .cs-footer-nav-card {
        background: #FFFFFF;
        border: 1px solid rgba(201,169,110,0.3);
        padding: 36px;
        border-radius: 6px;
        text-align: left;
        cursor: pointer;
        transition: border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .cs-footer-nav-card:hover {
        border-color: #C9A96E;
        transform: translateY(-4px);
        box-shadow: 0 12px 36px rgba(201,169,110,0.15);
      }

      .cs-fnav-lbl {
        font-size: 10px; font-weight: 600; letter-spacing: 0.18em; color: #C9A96E;
      }
      .cs-fnav-title {
        font-family: var(--font-display); font-size: 22px; color: #1A1A1A;
      }
      .cs-fnav-sub {
        font-size: 12px; color: #777777;
      }

      /* CTA Section */
      .cs-cta-section {
        background: #1A1A1A;
        color: #FFFFFF;
        padding: 120px 40px;
      }

      .cs-cta-title {
        font-family: var(--font-display);
        font-size: clamp(2.4rem, 4.5vw, 3.6rem);
        font-weight: 400;
        margin-bottom: 12px;
      }

      .cs-cta-sub {
        font-family: var(--font-display);
        font-style: italic;
        font-size: 20px;
        color: #C9A96E;
        margin-bottom: 36px;
      }

      .cs-cta-main-btn {
        background: #C9A96E;
        color: #1A1A1A;
        border: none;
        padding: 16px 40px;
        font-family: var(--font-body);
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.18em;
        border-radius: 4px;
        cursor: pointer;
        transition: background 0.3s ease, transform 0.3s ease;
      }
      .cs-cta-main-btn:hover {
        background: #D4B57A;
        transform: translateY(-2px);
      }

      /* Lightbox */
      .cs-lightbox {
        position: fixed;
        top: 0; left: 0; width: 100vw; height: 100vh;
        background: rgba(10, 10, 10, 0.95);
        backdrop-filter: blur(16px);
        z-index: 10000;
        display: none;
        align-items: center;
        justify-content: center;
      }
      .cs-lightbox.active { display: flex; }

      .cs-lb-close {
        position: absolute; top: 24px; right: 32px;
        background: none; border: none; color: #FFF; font-size: 36px; cursor: pointer;
      }
      .cs-lb-prev, .cs-lb-next {
        position: absolute; top: 50%; transform: translateY(-50%);
        background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2);
        color: #FFF; font-size: 24px; padding: 14px 20px; border-radius: 4px; cursor: pointer;
      }
      .cs-lb-prev { left: 24px; }
      .cs-lb-next { right: 24px; }

      .cs-lb-content {
        max-width: 85vw; max-height: 85vh; text-align: center;
      }
      #cs-lb-img {
        max-width: 100%; max-height: 75vh; object-fit: contain; border-radius: 4px;
      }
      .cs-lb-caption {
        color: rgba(255,255,255,0.85); font-size: 14px; margin-top: 16px; font-weight: 300;
      }

      /* Responsive Media Queries */
      @media (max-width: 991px) {
        .cs-grid-2 { grid-template-columns: 1fr; gap: 40px; }
        .cs-req-grid { grid-template-columns: 1fr 1fr; }
        .cs-room-card, .cs-room-card:nth-child(even) { grid-template-columns: 1fr; }
        .cs-room-card:nth-child(even) .cs-room-img-wrap { order: 0; }
        .cs-gallery-grid { grid-template-columns: 1fr 1fr; }
        .cs-gallery-wide { grid-column: span 1; }
        .cs-process-grid { grid-template-columns: 1fr 1fr; }
        .cs-metrics-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
      }

      @media (max-width: 767px) {
        .cs-nav { padding: 0 20px; }
        .cs-nav-brand { display: none; }
        .cs-hero { padding: 120px 24px 60px; min-height: 80vh; }
        .cs-section { padding: 60px 20px; }
        .cs-req-grid { grid-template-columns: 1fr; }
        .cs-gallery-grid { grid-template-columns: 1fr; }
        .cs-process-grid { grid-template-columns: 1fr; }
        .cs-metrics-grid { grid-template-columns: 1fr 1fr; padding: 28px 20px; }
        .cs-footer-nav-grid { grid-template-columns: 1fr; }
      }
    </style>
  `;

  // Display overlay
  container.style.display = 'block';
  container.scrollTop = 0;

  // Event Listeners
  // 1. Back to projects
  const backBtn = container.querySelector('#cs-back-btn');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      window.history.pushState({}, '', '/#portfolio');
      container.style.display = 'none';
      const portfolioSec = document.getElementById('portfolio');
      if (portfolioSec) portfolioSec.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // 2. Navigation Prev / Next
  container.querySelectorAll('.cs-nav-prev, .cs-nav-next').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const targetSlug = e.currentTarget.getAttribute('data-slug');
      if (targetSlug) {
        window.history.pushState({ slug: targetSlug }, '', `/projects/${targetSlug}`);
        renderProjectCaseStudy(targetSlug);
      }
    });
  });

  // 3. Before / After Pointer Slider Mechanics
  const slider = container.querySelector('#cs-ba-slider');
  const afterWrap = container.querySelector('#cs-ba-after-wrap');
  const line = container.querySelector('#cs-ba-line');

  if (slider && afterWrap && line) {
    let isDragging = false;

    const updateSliderPos = (clientX) => {
      const rect = slider.getBoundingClientRect();
      const x = clientX - rect.left;
      let percent = (x / rect.width) * 100;
      percent = Math.max(0, Math.min(100, percent));

      afterWrap.style.clipPath = `inset(0 0 0 ${percent}%)`;
      line.style.left = `${percent}%`;
    };

    slider.addEventListener('pointerdown', (e) => {
      isDragging = true;
      try { slider.setPointerCapture(e.pointerId); } catch (err) {}
      updateSliderPos(e.clientX);
    });

    slider.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      updateSliderPos(e.clientX);
    });

    const stopDrag = (e) => {
      if (isDragging) {
        isDragging = false;
        try { slider.releasePointerCapture(e.pointerId); } catch (err) {}
      }
    };

    slider.addEventListener('pointerup', stopDrag);
    slider.addEventListener('pointercancel', stopDrag);
  }

  // 4. Lightbox Gallery Mechanics
  const lightbox = container.querySelector('#cs-lightbox');
  const lbImg = container.querySelector('#cs-lb-img');
  const lbCaption = container.querySelector('#cs-lb-caption');
  const lbClose = container.querySelector('#cs-lb-close');
  const lbPrev = container.querySelector('#cs-lb-prev');
  const lbNext = container.querySelector('#cs-lb-next');

  let currentGalleryIdx = 0;

  const showLightboxImage = (idx) => {
    if (idx < 0) idx = project.gallery.length - 1;
    if (idx >= project.gallery.length) idx = 0;
    currentGalleryIdx = idx;

    const item = project.gallery[currentGalleryIdx];
    lbImg.src = item.url;
    lbCaption.textContent = `${item.caption} (${currentGalleryIdx + 1} of ${project.gallery.length})`;
    lightbox.classList.add('active');
  };

  container.querySelectorAll('.cs-gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const idx = parseInt(item.getAttribute('data-index'), 10);
      showLightboxImage(idx);
    });
  });

  if (lbClose) lbClose.addEventListener('click', () => lightbox.classList.remove('active'));
  if (lbPrev) lbPrev.addEventListener('click', () => showLightboxImage(currentGalleryIdx - 1));
  if (lbNext) lbNext.addEventListener('click', () => showLightboxImage(currentGalleryIdx + 1));

  // Keyboard navigation for lightbox & ESC close
  const handleKeydown = (e) => {
    if (container.style.display === 'none') return;
    if (lightbox.classList.contains('active')) {
      if (e.key === 'Escape') lightbox.classList.remove('active');
      if (e.key === 'ArrowLeft') showLightboxImage(currentGalleryIdx - 1);
      if (e.key === 'ArrowRight') showLightboxImage(currentGalleryIdx + 1);
    }
  };
  window.addEventListener('keydown', handleKeydown);
}
