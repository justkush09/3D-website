import { projectsData } from '../data/projectsData.js';

export function initPortfolio() {
  const section = document.getElementById('portfolio');
  if (!section) return;

  const projectCardsHtml = projectsData
    .map(
      (project) => `
      <div class="portfolio-card" data-id="${project.id}">
        <!-- Image Container -->
        <div class="portfolio-img-wrap">
          <img src="${project.cardImage}" alt="${project.title}" class="portfolio-visual-bg" />
        </div>

        <!-- Card Footer -->
        <div class="portfolio-card-footer">
          <h3 class="portfolio-card-title">${project.title}</h3>
          <p class="portfolio-card-category">${project.category}</p>
          <p class="portfolio-card-meta">${project.location} &bull; ${project.area}</p>
        </div>
      </div>
    `
    )
    .join('');

  section.innerHTML = `
    <div class="portfolio-section-wrapper">
      <!-- Section Header -->
      <div class="portfolio-header-container">
        <p class="portfolio-eyebrow">OUR WORK</p>
        <h2 class="portfolio-main-title">SELECTED PROJECTS</h2>
        <div class="portfolio-accent-line"></div>
        <p class="portfolio-subtitle">Thoughtful interiors for modern living, wherever home may be.</p>
      </div>

      <!-- 4-Column Responsive Grid -->
      <div class="portfolio-grid-container" id="portfolio-grid">
        ${projectCardsHtml}
      </div>

      <!-- Centered Action Button -->
      <div class="portfolio-bottom-actions">
        <button class="portfolio-view-all-btn" id="portfolio-view-all-btn" type="button">
          VIEW ALL PROJECTS &rarr;
        </button>
      </div>
    </div>

    <style>
      .portfolio-section-wrapper {
        padding: 100px 0 120px;
        background-color: #FAF8F5;
        position: relative;
        overflow: hidden;
      }

      .portfolio-header-container {
        max-width: 800px;
        margin: 0 auto 56px;
        text-align: center;
        padding: 0 24px;
      }

      .portfolio-eyebrow {
        font-family: var(--font-body, 'Inter', sans-serif);
        font-size: 11px;
        font-weight: 600;
        color: #C9A96E;
        letter-spacing: 0.25em;
        text-transform: uppercase;
        margin-bottom: 12px;
      }

      .portfolio-main-title {
        font-family: var(--font-display, 'Playfair Display', serif);
        font-size: clamp(2.4rem, 4.2vw, 3.6rem);
        color: #1A1A1A;
        font-weight: 400;
        letter-spacing: 0.02em;
        line-height: 1.1;
        margin-bottom: 16px;
      }

      .portfolio-accent-line {
        width: 48px;
        height: 2px;
        background-color: #C9A96E;
        margin: 0 auto 20px;
      }

      .portfolio-subtitle {
        font-family: var(--font-body, 'Inter', sans-serif);
        font-size: 15px;
        color: #666666;
        font-weight: 300;
        line-height: 1.6;
        margin: 0;
      }

      /* 4-Column Responsive Grid */
      .portfolio-grid-container {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 20px;
        max-width: 1360px;
        margin: 0 auto 50px;
        padding: 0 32px;
        box-sizing: border-box;
      }

      .portfolio-card {
        display: flex;
        flex-direction: column;
        width: 100%;
        background-color: #FFFFFF;
        border-radius: 6px;
        overflow: hidden;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
        transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease;
      }

      .portfolio-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
      }

      .portfolio-img-wrap {
        width: 100%;
        aspect-ratio: 4 / 5;
        position: relative;
        overflow: hidden;
        background-color: #1A1A1A;
      }

      .portfolio-visual-bg {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        display: block;
        transition: transform 0.5s ease;
      }

      .portfolio-card:hover .portfolio-visual-bg {
        transform: scale(1.03);
      }

      /* White Card Footer */
      .portfolio-card-footer {
        padding: 20px 18px 22px;
        background-color: #FFFFFF;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      .portfolio-card-title {
        font-family: var(--font-display, 'Playfair Display', serif);
        font-size: 17px;
        color: #1A1A1A;
        font-weight: 500;
        margin: 0;
        line-height: 1.25;
        letter-spacing: -0.01em;
      }

      .portfolio-card-category {
        font-family: var(--font-body, 'Inter', sans-serif);
        font-size: 11px;
        color: #C9A96E;
        font-weight: 600;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        margin: 0;
      }

      .portfolio-card-meta {
        font-family: var(--font-body, 'Inter', sans-serif);
        font-size: 12px;
        color: #888888;
        font-weight: 400;
        margin: 0;
      }

      /* View All Projects Button */
      .portfolio-bottom-actions {
        display: flex;
        justify-content: center;
        padding: 0 20px;
      }

      .portfolio-view-all-btn {
        background: transparent;
        color: #555555;
        border: 1px solid #C9A96E;
        padding: 12px 32px;
        font-family: var(--font-body, 'Inter', sans-serif);
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        border-radius: 2px;
        cursor: pointer;
        transition: background 0.3s ease, color 0.3s ease;
      }

      .portfolio-view-all-btn:hover {
        background: #C9A96E;
        color: #FFFFFF;
      }

      /* Responsive Breakpoints */
      @media (max-width: 1024px) {
        .portfolio-grid-container {
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          padding: 0 24px;
        }
      }

      @media (max-width: 640px) {
        .portfolio-section-wrapper {
          padding: 60px 0 80px;
        }
        .portfolio-grid-container {
          grid-template-columns: 1fr;
          gap: 24px;
          padding: 0 20px;
        }
      }
    </style>
  `;
}
