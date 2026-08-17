export function initMarquee() {
  const section = document.getElementById('marquee');
  if (!section) return;

  const phraseSet = `
    <span>Great Design Changes How You Feel</span>
    <span class="quote-diamond">◆</span>
    <span>Every Room Has A Story</span>
    <span class="quote-diamond">◆</span>
    <span>Design With Intention</span>
    <span class="quote-diamond">◆</span>
    <span>Details Define Excellence</span>
    <span class="quote-diamond">◆</span>
    <span>Space Is Emotion</span>
    <span class="quote-diamond">◆</span>
  `;

  section.innerHTML = `
    <div class="quote-marquee-wrapper" style="background-color: #1A1A1A; height: 120px; display: flex; align-items: center; overflow: hidden; position: relative; border-top: 1px solid rgba(201, 169, 110, 0.2); border-bottom: 1px solid rgba(201, 169, 110, 0.2);">
      
      <div class="quote-marquee-track">
        <div class="quote-marquee-content">${phraseSet}</div>
        <div class="quote-marquee-content">${phraseSet}</div>
      </div>

    </div>

    <style>
      .quote-marquee-track {
        display: flex;
        white-space: nowrap;
        width: max-content;
        animation: quoteMarquee 28s linear infinite;
        will-change: transform;
      }

      .quote-marquee-content {
        display: flex;
        align-items: center;
        gap: 24px;
        padding-right: 24px;
        font-family: var(--font-display);
        font-style: italic;
        font-size: clamp(24px, 3vw, 36px);
        color: #C9A96E;
        letter-spacing: 1px;
        line-height: 1.2;
      }

      .quote-diamond {
        font-style: normal;
        font-size: 18px;
        color: #C9A96E;
        opacity: 0.8;
      }

      @keyframes quoteMarquee {
        from {
          transform: translateX(0);
        }
        to {
          transform: translateX(-50%);
        }
      }
    </style>
  `;
}
