export function initInstagram() {
  const section = document.getElementById('instagram');
  if (!section) return;

  const instaPosts = [
    {
      image: '/journal-01-living.png',
      alt: 'Living room styling - Indian Minimalist'
    },
    {
      image: '/journal-02-kitchen.png',
      alt: 'Contemporary kitchen & dining - Indian Minimalist'
    },
    {
      image: '/journal-03-lighting.png',
      alt: 'Home styling & lighting - Indian Minimalist'
    },
    {
      image: '/journal-04-ceramics.png',
      alt: 'Artisan decor & ceramics - Indian Minimalist'
    },
    {
      image: '/journal-05-textiles.png',
      alt: 'Bedroom & minimalist textiles - Indian Minimalist'
    },
    {
      image: '/journal-06-joinery.png',
      alt: 'Home office & custom joinery - Indian Minimalist'
    }
  ];

  const postsHtml = instaPosts
    .map(
      (post) => `
      <a href="https://www.instagram.com/indian.minimalist/" target="_blank" rel="noopener noreferrer" class="insta-post-card">
        <img src="${post.image}" alt="${post.alt}" class="insta-post-img" />
        <div class="insta-hover-overlay">
          <span class="insta-hover-text">VIEW ON INSTAGRAM &rarr;</span>
        </div>
      </a>
    `
    )
    .join('');

  section.innerHTML = `
    <div class="instagram-section-container">
      <!-- Header Area -->
      <div class="instagram-header">
        <p class="instagram-eyebrow">FROM INSTAGRAM</p>
        
        <a href="https://www.instagram.com/indian.minimalist/" target="_blank" rel="noopener noreferrer" class="instagram-handle-link">
          <svg class="instagram-svg-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
          <h2 class="instagram-handle-title">@indian.minimalist</h2>
        </a>

        <div class="instagram-accent-line"></div>

        <p class="instagram-subtitle">
          Calm &amp; intentional home inspiration, styling ideas and beautiful everyday spaces.
        </p>
      </div>

      <!-- 6-Image Grid -->
      <div class="instagram-grid">
        ${postsHtml}
      </div>

      <!-- Follow Button -->
      <div class="instagram-bottom-cta">
        <a href="https://www.instagram.com/indian.minimalist/" target="_blank" rel="noopener noreferrer" class="instagram-follow-btn">
          FOLLOW @indian.minimalist &rarr;
        </a>
      </div>
    </div>

    <style>
      .instagram-section-container {
        background-color: #1A1A1A;
        padding: 90px 24px 105px;
        width: 100%;
        box-sizing: border-box;
        position: relative;
      }

      .instagram-header {
        max-width: 650px;
        margin: 0 auto 48px;
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .instagram-eyebrow {
        font-family: var(--font-body, 'Inter', sans-serif);
        font-size: 11px;
        font-weight: 600;
        color: #C9A96E;
        letter-spacing: 0.25em;
        text-transform: uppercase;
        margin-bottom: 12px;
      }

      .instagram-handle-link {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        text-decoration: none;
        margin-bottom: 8px;
        transition: transform 0.3s ease;
      }

      .instagram-handle-link:hover {
        transform: translateY(-2px);
      }

      .instagram-svg-icon {
        flex-shrink: 0;
      }

      .instagram-handle-title {
        font-family: var(--font-display, 'Playfair Display', serif);
        font-size: clamp(2rem, 3.8vw, 3rem);
        color: #F8F5EE;
        font-weight: 400;
        line-height: 1.1;
        margin: 0;
        letter-spacing: 0.01em;
      }

      .instagram-accent-line {
        width: 48px;
        height: 2px;
        background-color: #C9A96E;
        margin: 14px auto 16px;
      }

      .instagram-subtitle {
        font-family: var(--font-body, 'Inter', sans-serif);
        font-size: 15px;
        color: rgba(255, 255, 255, 0.7);
        font-weight: 300;
        line-height: 1.6;
        margin: 0;
      }

      /* 6 Images Grid */
      .instagram-grid {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        gap: 16px;
        max-width: 1360px;
        margin: 0 auto 48px;
      }

      .insta-post-card {
        position: relative;
        aspect-ratio: 1 / 1;
        overflow: hidden;
        border-radius: 4px;
        background-color: #242424;
        display: block;
        text-decoration: none;
      }

      .insta-post-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        display: block;
        transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
      }

      .insta-hover-overlay {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.65);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 12px;
        opacity: 0;
        transition: opacity 0.35s ease;
      }

      .insta-hover-text {
        font-family: var(--font-body, 'Inter', sans-serif);
        font-size: 11px;
        font-weight: 600;
        color: #C9A96E;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        text-align: center;
        transform: translateY(6px);
        transition: transform 0.35s ease;
      }

      .insta-post-card:hover .insta-post-img {
        transform: scale(1.06);
      }

      .insta-post-card:hover .insta-hover-overlay {
        opacity: 1;
      }

      .insta-post-card:hover .insta-hover-text {
        transform: translateY(0);
      }

      /* Follow Button */
      .instagram-bottom-cta {
        display: flex;
        justify-content: center;
      }

      .instagram-follow-btn {
        display: inline-block;
        background: transparent;
        color: #C9A96E;
        border: 1px solid #C9A96E;
        padding: 12px 32px;
        font-family: var(--font-body, 'Inter', sans-serif);
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        border-radius: 2px;
        text-decoration: none;
        transition: background 0.3s ease, color 0.3s ease;
      }

      .instagram-follow-btn:hover {
        background: #C9A96E;
        color: #1A1A1A;
      }

      /* Responsive Layout */
      @media (max-width: 1024px) {
        .instagram-grid {
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
      }

      @media (max-width: 640px) {
        .instagram-section-container {
          padding: 60px 16px 80px;
        }
        .instagram-grid {
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
      }
    </style>
  `;
}
