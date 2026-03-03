import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-vision-mission',
  standalone: true,
  imports: [RouterLink],
  styles: [`
    .vm-intro {
      color: #555;
      font-size: 0.95rem;
      line-height: 1.8;
      border-left: 4px solid #c8900a;
      padding-left: 1rem;
      margin-bottom: 1.8rem;
      font-style: italic;
    }
    .vision-list { display: flex; flex-direction: column; gap: 1rem; }
    .vision-item {
      display: flex;
      align-items: flex-start;
      gap: 1.2rem;
      background: #f7f9ff;
      border: 1px solid #dde6f5;
      border-radius: 8px;
      padding: 1.3rem 1.4rem;
    }
    .vision-num {
      flex-shrink: 0;
      width: 42px;
      height: 42px;
      background: #003580;
      color: #fff;
      font-family: 'Playfair Display', serif;
      font-size: 1rem;
      font-weight: 700;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .vision-text { color: #333; font-size: 0.95rem; line-height: 1.75; margin: 0; padding-top: 0.6rem; }
    .mission-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 1.2rem;
    }
    .mission-card {
      background: #f7f9ff;
      border: 1px solid #dde6f5;
      border-top: 4px solid #003580;
      border-radius: 8px;
      padding: 1.6rem 1.4rem;
    }
    .mission-icon { font-size: 2rem; margin-bottom: 0.8rem; }
    .mission-title { font-family: 'Inter', sans-serif; font-size: 1rem; font-weight: 700; color: #002060; margin-bottom: 0.6rem; }
    .mission-text { color: #555; font-size: 0.87rem; line-height: 1.7; margin: 0; }
    .values-row { display: flex; flex-wrap: wrap; gap: 0.8rem; margin-top: 0.5rem; }
    .value-chip {
      background: #003580;
      color: #fff;
      font-size: 0.85rem;
      font-weight: 600;
      padding: 0.5rem 1.2rem;
      border-radius: 20px;
    }
  `],
  template: `
    <div class="pg-banner">
      <div class="pg-banner-inner">
        <nav class="pg-breadcrumb">
          <a routerLink="/">Home</a> &rsaquo; About Us &rsaquo; <span>Vision &amp; Mission</span>
        </nav>
        <h1 class="pg-title">Vision &amp; Mission</h1>
      </div>
    </div>

    <div class="pg-body">
      <div class="pg-inner">

        <!-- Vision -->
        <div class="pg-section">
          <h2 class="pg-sec-title">Our Vision</h2>
          <div class="pg-divider"></div>
          <p class="vm-intro">
            We envision a future where every woman, regardless of her socio-economic background,
            has access to world-class education and the opportunity to lead a life of dignity and achievement.
          </p>
          <div class="vision-list">
            @for (v of visions; track v.number) {
              <div class="vision-item">
                <div class="vision-num">{{ v.number }}</div>
                <p class="vision-text">{{ v.text }}</p>
              </div>
            }
          </div>
        </div>

        <!-- Mission -->
        <div class="pg-section">
          <h2 class="pg-sec-title">Our Mission</h2>
          <div class="pg-divider"></div>
          <p class="vm-intro">
            Guided by our vision, our mission defines how we serve our students every day —
            through education, environment, and empowerment.
          </p>
          <div class="mission-grid">
            @for (m of missions; track m.title) {
              <div class="mission-card">
                <div class="mission-icon">{{ m.icon }}</div>
                <h3 class="mission-title">{{ m.title }}</h3>
                <p class="mission-text">{{ m.text }}</p>
              </div>
            }
          </div>
        </div>

        <!-- Core Values -->
        <div class="pg-section">
          <h2 class="pg-sec-title">Core Values</h2>
          <div class="pg-divider"></div>
          <div class="values-row">
            <div class="value-chip">🤝 Integrity</div>
            <div class="value-chip">📚 Excellence</div>
            <div class="value-chip">⚖️ Equity</div>
            <div class="value-chip">🌍 Inclusivity</div>
            <div class="value-chip">💡 Innovation</div>
            <div class="value-chip">🌱 Growth</div>
          </div>
        </div>

      </div>
    </div>
  `,
})
export class VisionMissionComponent {
  visions = [
    {
      number: '01',
      text: 'To be an exceptional educational institution offering high-quality, value-based education to students from marginalized communities, while maintaining the standards of premier institutions.',
    },
    {
      number: '02',
      text: 'To empower students from marginalized communities to rise above barriers and become the future leaders, innovators, and changemakers of society.',
    },
  ];

  missions = [
    {
      icon: '💪',
      title: 'Empowerment',
      text: 'To equip every student with self-confidence, critical thinking, and collaborative skills needed to face the challenges of the 21st century with resilience and purpose.',
    },
    {
      icon: '📖',
      title: 'Quality Education',
      text: 'To offer comprehensive academic programmes and extracurricular opportunities that challenge students to think broadly, grow continuously, and reach their fullest potential.',
    },
    {
      icon: '🌱',
      title: 'Holistic Development',
      text: 'To foster a nurturing and inclusive environment that equally prioritizes academic excellence, physical well-being, and mental health — shaping well-rounded individuals ready for life.',
    },
  ];
}
