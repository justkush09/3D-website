export function initPortfolio() {
  const section = document.getElementById('portfolio');
  if (!section) return;

  const projects = [
    {
      name: "Andheri Residence",
      category: "RESIDENTIAL",
      image: "/frames1/ezgif-frame-045.png",
      location: "Private Residence • 3,200 sq.ft"
    },
    {
      name: "Lower Parel Office",
      category: "COMMERCIAL",
      image: "/frames1/ezgif-frame-140.png",
      location: "Corporate Suite • 5,800 sq.ft"
    },
    {
      name: "Bandra Villa",
      category: "RESIDENTIAL",
      image: "/frames2/ezgif-frame-075.png",
      location: "Heritage Restoration • 4,500 sq.ft"
    },
    {
      name: "Worli Penthouse",
      category: "RESIDENTIAL",
      image: "/frames2/ezgif-frame-160.png",
      location: "Skyline Suite • 4,100 sq.ft"
    },
    {
      name: "Juhu Townhouse",
      category: "RESIDENTIAL",
      image: "/frames1/ezgif-frame-240.png",
      location: "Coastal Property • 3,800 sq.ft"
    },
    {
      name: "BKC Studio",
      category: "COMMERCIAL",
      image: "/frames2/ezgif-frame-260.png",
      location: "Design Agency • 2,900 sq.ft"
    }
  ];

  const cardsHtml = projects
    .map((project, idx) => `
      <div class="portfolio-card" style="width: 360px; flex-shrink: 0; scroll-snap-align: start;">
        
        <!-- Architectural Image Container -->
        <div class="portfolio-img-wrap" style="width: 360px; height: 480px; border-radius: 3px; overflow: hidden; position: relative; background-color: #1A1A1A; cursor: pointer;">
          
          <img class="portfolio-visual-bg" src="${project.image}" alt="${project.name}" style="width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);">

          <!-- Inner Architectural Number Tag -->
          <div style="position: absolute; top: 16px; right: 16px; font-family: var(--font-display); font-size: 32px; color: rgba(255,255,255,0.75); font-weight: 300; text-shadow: 0 2px 10px rgba(0,0,0,0.5); pointer-events: none;">
            0${idx + 1}
          </div>

          <!-- Bottom Subtle Gradient & Meta Tag -->
          <div style="position: absolute; bottom: 0; left: 0; right: 0; padding: 24px; background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 100%); pointer-events: none;">
            <span style="font-family: var(--font-body); font-size: 11px; color: rgba(255,255,255,0.9); letter-spacing: 0.1em; text-transform: uppercase;">
              ${project.location}
            </span>
          </div>

          <!-- Hover Dark Overlay -->
          <div class="portfolio-hover-overlay" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(26, 26, 26, 0.45); opacity: 0; transition: opacity 0.4s ease; display: flex; align-items: center; justify-content: center; pointer-events: none;">
            <span style="font-family: var(--font-body); font-size: 13px; font-weight: 500; color: #FFFFFF; letter-spacing: 0.14em; text-transform: uppercase; border-bottom: 1px solid #C9A96E; padding-bottom: 4px;">
              View Project &rarr;
            </span>
          </div>

        </div>

        <!-- Project Meta Details -->
        <h3 style="font-family: var(--font-display); font-size: 22px; color: #1A1A1A; font-weight: 400; margin-top: 18px; margin-bottom: 4px; line-height: 1.2;">
          ${project.name}
        </h3>

        <p style="font-family: var(--font-body); font-size: 11px; color: #C9A96E; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; margin: 0;">
          ${project.category}
        </p>

      </div>
    `)
    .join('');

  section.innerHTML = `
    <div class="portfolio-section-wrapper" style="background-color: #FFFFFF; padding: 80px 0 100px; width: 100%; box-sizing: border-box; overflow: hidden;">
      
      <!-- Centered Section Header -->
      <div style="text-align: center; max-width: 600px; margin: 0 auto 40px; padding: 0 20px;">
        <p style="font-family: var(--font-body); font-size: 10px; font-weight: 500; color: #C9A96E; letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 12px;">
          OUR WORK
        </p>
        <h2 style="font-family: var(--font-display); font-size: clamp(2rem, 4vw, 3rem); color: #1A1A1A; font-weight: 400; line-height: 1.1; margin-bottom: 12px;">
          SELECTED PROJECTS
        </h2>
        <p style="font-family: var(--font-body); font-size: 16px; color: #666666; font-weight: 300; line-height: 1.5; margin: 0 auto; max-width: 50ch;">
          A collection of spaces we've had the privilege to design
        </p>
      </div>

      <!-- Horizontal Scroll Gallery Container -->
      <div id="portfolio-gallery-container" class="portfolio-gallery-container">
        ${cardsHtml}
      </div>

    </div>

    <style>
      .portfolio-gallery-container {
        display: flex;
        gap: 24px;
        overflow-x: auto;
        padding: 20px 60px 48px;
        scrollbar-width: none;
        -ms-overflow-style: none;
        scroll-snap-type: x mandatory;
        cursor: grab;
        user-select: none;
        -webkit-overflow-scrolling: touch;
      }

      .portfolio-gallery-container::-webkit-scrollbar {
        display: none;
      }

      .portfolio-gallery-container.active-drag {
        cursor: grabbing;
        scroll-snap-type: none;
      }

      .portfolio-img-wrap:hover .portfolio-visual-bg {
        transform: scale(1.04);
      }

      .portfolio-img-wrap:hover .portfolio-hover-overlay {
        opacity: 1 !important;
      }

      @media (max-width: 767px) {
        .portfolio-gallery-container {
          padding: 20px 20px 40px !important;
          gap: 16px !important;
        }
        .portfolio-card, .portfolio-img-wrap {
          width: 280px !important;
        }
        .portfolio-img-wrap {
          height: 380px !important;
        }
      }
    </style>
  `;

  // JS Drag-to-Scroll Mechanics
  const gallery = document.getElementById('portfolio-gallery-container');
  if (!gallery) return;

  let isDown = false;
  let startX;
  let scrollLeft;

  gallery.addEventListener('mousedown', (e) => {
    isDown = true;
    gallery.classList.add('active-drag');
    startX = e.pageX - gallery.offsetLeft;
    scrollLeft = gallery.scrollLeft;
  });

  gallery.addEventListener('mouseleave', () => {
    isDown = false;
    gallery.classList.remove('active-drag');
  });

  gallery.addEventListener('mouseup', () => {
    isDown = false;
    gallery.classList.remove('active-drag');
  });

  gallery.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - gallery.offsetLeft;
    const walk = (x - startX) * 1.5;
    gallery.scrollLeft = scrollLeft - walk;
  });
}
