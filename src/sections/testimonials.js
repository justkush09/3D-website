export function initTestimonials() {
  const section = document.getElementById('testimonials');
  if (!section) return;

  const testimonials = [
    {
      name: "Ananya & Rohan Mehta",
      city: "Mumbai",
      initials: "AM",
      quote: "They transformed our apartment into something from a magazine. The light and material harmony are simply sublime.",
      tag: "Residential — Bandra, Mumbai"
    },
    {
      name: "Vikram Singhania",
      city: "Delhi",
      initials: "VS",
      quote: "Flawless execution from concept to final white-glove delivery. Our office space has elevated our entire corporate culture.",
      tag: "Commercial — Cyber City, Gurugram"
    },
    {
      name: "Priya & Dev Kothari",
      city: "Mumbai",
      initials: "PK",
      quote: "The custom Italian joinery and lighting orchestration in our penthouse exceeded every expectation we had.",
      tag: "Residential — Worli, Mumbai"
    },
    {
      name: "Sunil Bajaj",
      city: "Bengaluru",
      initials: "SB",
      quote: "Their spatial visualization rendered every finish perfectly before construction even started. True master design studio.",
      tag: "Residential — Indiranagar, Bengaluru"
    },
    {
      name: "Kavita Kapoor",
      city: "Mumbai",
      initials: "KK",
      quote: "An extraordinary eye for detail and vintage curation. Our townhouse feels infinitely warm, sophisticated, and personal.",
      tag: "Residential — Juhu, Mumbai"
    }
  ];

  const cardsHtml = testimonials
    .map(item => `
      <div class="testimonial-card">
        
        <div>
          <!-- Header: Avatar + Client Meta -->
          <div style="display: flex; align-items: center; gap: 14px;">
            <div style="width: 48px; height: 48px; border-radius: 50%; background-color: #FAF7F2; border: 1px solid rgba(201, 169, 110, 0.4); display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-size: 15px; color: #C9A96E; font-weight: 500; flex-shrink: 0;">
              ${item.initials}
            </div>
            <div>
              <h4 style="font-family: var(--font-body); font-size: 15px; font-weight: 600; color: #1A1A1A; margin: 0 0 2px;">
                ${item.name}
              </h4>
              <p style="font-family: var(--font-body); font-size: 13px; color: #666666; font-weight: 300; margin: 0;">
                ${item.city}
              </p>
            </div>
          </div>

          <!-- 5-Star Rating Row -->
          <div style="color: #C9A96E; font-size: 16px; letter-spacing: 3px; margin-top: 16px;">
            ★★★★★
          </div>

          <!-- Italic Quote -->
          <p style="font-family: var(--font-display); font-style: italic; font-size: 17px; color: #1A1A1A; line-height: 1.5; margin-top: 16px; margin-bottom: 0; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">
            "${item.quote}"
          </p>
        </div>

        <!-- Project Tag Footer -->
        <div style="font-family: var(--font-body); font-size: 11px; color: #C9A96E; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; margin-top: 20px; padding-top: 14px; border-top: 1px solid rgba(201, 169, 110, 0.2);">
          ${item.tag}
        </div>

      </div>
    `)
    .join('');

  section.innerHTML = `
    <div class="testimonials-section-wrapper" style="background-color: #FAF7F2; padding: 80px 0 100px; width: 100%; box-sizing: border-box; overflow: hidden;">
      
      <!-- Centered Section Header -->
      <div style="text-align: center; max-width: 600px; margin: 0 auto 40px; padding: 0 20px;">
        <p style="font-family: var(--font-body); font-size: 10px; font-weight: 500; color: #C9A96E; letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 12px;">
          CLIENT LOVE
        </p>
        <h2 style="font-family: var(--font-display); font-size: clamp(2rem, 4vw, 3rem); color: #1A1A1A; font-weight: 400; line-height: 1.1; margin: 0;">
          WHAT OUR CLIENTS SAY
        </h2>
      </div>

      <!-- Horizontal Drag Carousel Container -->
      <div id="testimonials-carousel" class="testimonials-carousel-container">
        ${cardsHtml}
      </div>

      <!-- Disclaimer Below Carousel -->
      <p style="font-family: var(--font-body); font-size: 12px; color: #666666; font-weight: 300; text-align: center; margin-top: 32px; margin-bottom: 0;">
        All reviews are unpaid and shared with permission
      </p>

    </div>

    <style>
      .testimonials-carousel-container {
        display: flex;
        gap: 24px;
        overflow-x: auto;
        padding: 20px 60px 40px;
        scrollbar-width: none;
        -ms-overflow-style: none;
        scroll-snap-type: x mandatory;
        cursor: grab;
        user-select: none;
        -webkit-overflow-scrolling: touch;
      }

      .testimonials-carousel-container::-webkit-scrollbar {
        display: none;
      }

      .testimonials-carousel-container.active-drag {
        cursor: grabbing;
        scroll-snap-type: none;
      }

      .testimonial-card {
        width: 340px;
        flex-shrink: 0;
        scroll-snap-align: start;
        background-color: #FFFFFF;
        border-left: 2px solid #C9A96E;
        border-top: 1px solid rgba(201, 169, 110, 0.2);
        border-right: 1px solid rgba(201, 169, 110, 0.2);
        border-bottom: 1px solid rgba(201, 169, 110, 0.2);
        border-radius: 2px;
        padding: 32px;
        box-shadow: 0 2px 16px rgba(0, 0, 0, 0.04);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
      }

      .testimonial-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
      }

      @media (max-width: 767px) {
        .testimonials-carousel-container {
          padding: 20px 20px 32px !important;
          gap: 16px !important;
        }
        .testimonial-card {
          width: 280px !important;
          padding: 24px !important;
        }
      }
    </style>
  `;

  // JS Drag-to-Scroll Mechanics
  const carousel = document.getElementById('testimonials-carousel');
  if (!carousel) return;

  let isDown = false;
  let startX;
  let scrollLeft;

  carousel.addEventListener('mousedown', (e) => {
    isDown = true;
    carousel.classList.add('active-drag');
    startX = e.pageX - carousel.offsetLeft;
    scrollLeft = carousel.scrollLeft;
  });

  carousel.addEventListener('mouseleave', () => {
    isDown = false;
    carousel.classList.remove('active-drag');
  });

  carousel.addEventListener('mouseup', () => {
    isDown = false;
    carousel.classList.remove('active-drag');
  });

  carousel.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - carousel.offsetLeft;
    const walk = (x - startX) * 1.5;
    carousel.scrollLeft = scrollLeft - walk;
  });
}
