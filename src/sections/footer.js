export function initFooter() {
  const section = document.getElementById('footer');
  if (!section) return;

  const keywordText = `Interior Design &nbsp;&middot;&nbsp; Space Planning &nbsp;&middot;&nbsp; Luxury Homes &nbsp;&middot;&nbsp; Commercial Design &nbsp;&middot;&nbsp; Home Styling &nbsp;&middot;&nbsp; 3D Visualization &nbsp;&middot;&nbsp; Mumbai &nbsp;&middot;&nbsp; India &nbsp;&middot;&nbsp;`;

  section.innerHTML = `
    <footer class="footer-wrapper" style="background-color: #111111; color: #FFFFFF; width: 100%; box-sizing: border-box;">
      
      <!-- Top Main Footer Content -->
      <div class="footer-top-container">
        
        <!-- Left Column: Logo & Tagline -->
        <div class="footer-brand-col">
          <h3 style="font-family: var(--font-display); font-size: 24px; color: #FFFFFF; font-weight: 400; margin: 0 0 8px; letter-spacing: 0.05em;">
            INDIAN MINIMALIST
          </h3>
          <p style="font-family: var(--font-body); font-size: 13px; color: rgba(255, 255, 255, 0.6); font-weight: 300; margin: 0;">
            Crafting warm, quiet, and intentional Indian spaces
          </p>
        </div>

        <!-- Right 3 Link Columns -->
        <div class="footer-links-wrapper">
          
          <!-- Column 1: Studio -->
          <div class="footer-nav-col">
            <h4 class="footer-nav-title">STUDIO</h4>
            <a href="#hero" class="footer-link">Home</a>
            <a href="#brand-statement" class="footer-link">Philosophy</a>
            <a href="#portfolio" class="footer-link">Selected Work</a>
            <a href="#process" class="footer-link">The Process</a>
            <a href="#trust-bar" class="footer-link">Press &amp; Awards</a>
          </div>

          <!-- Column 2: Services -->
          <div class="footer-nav-col">
            <h4 class="footer-nav-title">SERVICES</h4>
            <a href="#services" class="footer-link">Full Styling &amp; Direction</a>
            <a href="#services" class="footer-link">Renter-Friendly Upgrades</a>
            <a href="#services" class="footer-link">E-Design Consultation</a>
            <a href="#services" class="footer-link">Material Guidance</a>
            <a href="#cta" class="footer-link btn-open-consultation">Book Consultation</a>
          </div>

          <!-- Column 3: Connect -->
          <div class="footer-nav-col">
            <h4 class="footer-nav-title">CONNECT</h4>
            <a href="https://instagram.com/indian.minimalist" target="_blank" rel="noopener" class="footer-link">Instagram (@indian.minimalist)</a>
            <a href="#cta" class="footer-link btn-open-consultation">Consultation Booking</a>
            <a href="#admin/login" class="footer-link">Admin Dashboard</a>
            <a href="mailto:hello@indianminimalist.com" class="footer-link">hello@indianminimalist.com</a>
          </div>

        </div>

      </div>

      <!-- Scrolling Keyword Marquee Strip -->
      <div class="footer-keyword-strip">
        <div class="footer-keyword-track">
          <div class="footer-keyword-content">${keywordText} ${keywordText}</div>
          <div class="footer-keyword-content">${keywordText} ${keywordText}</div>
        </div>
      </div>

      <!-- Bottom Copyright Bar -->
      <div class="footer-bottom-bar">
        <p style="font-family: var(--font-body); font-size: 12px; color: rgba(255, 255, 255, 0.5); font-weight: 300; margin: 0;">
          &copy; 2026 Indian Minimalist. All rights reserved.
        </p>
        <div class="footer-legal-links">
          <a href="#" class="footer-legal-link">Privacy Policy</a>
          <span style="color: rgba(255,255,255,0.3);">/</span>
          <a href="#" class="footer-legal-link">Terms</a>
          <span style="color: rgba(255,255,255,0.3);">/</span>
          <a href="#" class="footer-legal-link">Sitemap</a>
        </div>
      </div>

    </footer>

    <style>
      .footer-top-container {
        padding: 80px 60px 60px;
        max-width: 1300px;
        margin: 0 auto;
        display: flex;
        justify-content: space-between;
        gap: 60px;
        box-sizing: border-box;
      }

      .footer-brand-col {
        max-width: 280px;
      }

      .footer-links-wrapper {
        display: flex;
        gap: 80px;
      }

      .footer-nav-title {
        font-family: var(--font-body);
        font-size: 11px;
        color: #C9A96E;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        font-weight: 600;
        margin: 0 0 20px;
      }

      .footer-link {
        display: block;
        font-family: var(--font-body);
        font-size: 14px;
        color: rgba(255, 255, 255, 0.6);
        text-decoration: none;
        margin-bottom: 12px;
        transition: color 0.2s ease;
        font-weight: 300;
      }

      .footer-link:hover {
        color: #FFFFFF;
      }

      .footer-keyword-strip {
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        padding: 16px 0;
        overflow: hidden;
        background-color: #0D0D0D;
      }

      .footer-keyword-track {
        display: flex;
        white-space: nowrap;
        width: max-content;
        animation: footerKeywordMarquee 35s linear infinite;
      }

      .footer-keyword-content {
        font-family: var(--font-body);
        font-size: 12px;
        color: rgba(255, 255, 255, 0.4);
        letter-spacing: 0.1em;
        text-transform: uppercase;
        font-weight: 400;
        padding-right: 24px;
      }

      @keyframes footerKeywordMarquee {
        from {
          transform: translateX(0);
        }
        to {
          transform: translateX(-50%);
        }
      }

      .footer-bottom-bar {
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        padding: 24px 60px;
        max-width: 1300px;
        margin: 0 auto;
        display: flex;
        justify-content: space-between;
        align-items: center;
        box-sizing: border-box;
      }

      .footer-legal-links {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .footer-legal-link {
        font-family: var(--font-body);
        font-size: 12px;
        color: rgba(255, 255, 255, 0.5);
        text-decoration: none;
        transition: color 0.2s ease;
      }

      .footer-legal-link:hover {
        color: #FFFFFF;
      }

      @media (max-width: 991px) {
        .footer-top-container {
          flex-direction: column;
          padding: 60px 30px 40px;
          gap: 40px;
        }
        .footer-links-wrapper {
          gap: 40px;
          flex-wrap: wrap;
        }
        .footer-bottom-bar {
          padding: 20px 30px;
        }
      }

      @media (max-width: 767px) {
        .footer-links-wrapper {
          display: grid !important;
          grid-template-columns: repeat(2, 1fr) !important;
          gap: 32px !important;
        }
        .footer-bottom-bar {
          flex-direction: column !important;
          gap: 12px !important;
          text-align: center !important;
        }
      }
    </style>
  `;
}
