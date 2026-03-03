import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Course {
  code: string;
  fullName: string;
  subjects: string[];
  subjectIcons: string[];
  description: string;
  careers: string[];
  color: string;
}

interface Degree {
  degree: string;
  fullForm: string;
  icon: string;
  color: string;
  borderColor: string;
  intro: string;
  courses: Course[];
}

@Component({
  selector: 'app-departments-courses',
  standalone: true,
  imports: [RouterLink],
  styles: [`

    .intro-section {
      background: #fff;
      border: 1px solid #dde6f5;
      border-radius: 8px;
      padding: 1.8rem 2rem;
      margin-bottom: 2rem;
      box-shadow: 0 2px 8px rgba(0,53,128,0.05);
    }
    .intro-section p { color: #444; font-size: 0.95rem; line-height: 1.8; margin-bottom: 0.8rem; }
    .intro-section p:last-child { margin-bottom: 0; }

    /* Degree Block */
    .degree-block { margin-bottom: 2.5rem; }

    .degree-header {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem 1.5rem;
      border-radius: 10px 10px 0 0;
      margin-bottom: 0;
    }
    .degree-icon {
      width: 52px;
      height: 52px;
      background: rgba(255,255,255,0.2);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.6rem;
      flex-shrink: 0;
    }
    .degree-info {}
    .degree-title {
      font-family: 'Playfair Display', serif;
      font-size: 1.4rem;
      color: #fff;
      margin-bottom: 0.1rem;
    }
    .degree-subtitle {
      font-size: 0.8rem;
      color: rgba(255,255,255,0.8);
      font-weight: 500;
    }

    .degree-intro {
      background: #f7f9ff;
      border: 1px solid #dde6f5;
      border-top: none;
      padding: 1rem 1.5rem;
      font-size: 0.88rem;
      color: #555;
      line-height: 1.7;
      border-radius: 0;
      margin-bottom: 1rem;
    }

    /* Course Cards Grid */
    .courses-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1.2rem;
    }

    .course-card {
      background: #fff;
      border: 1px solid #dde6f5;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,53,128,0.06);
      transition: transform 0.2s, box-shadow 0.2s;
      display: flex;
      flex-direction: column;
    }
    .course-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(0,53,128,0.12);
    }

    .course-card-top {
      padding: 1.2rem 1.4rem 1rem;
      border-bottom: 1px solid #f0f4ff;
    }
    .course-code-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.5rem;
    }
    .course-code {
      font-family: 'Playfair Display', serif;
      font-size: 1.5rem;
      font-weight: 700;
    }
    .course-duration {
      font-size: 0.72rem;
      font-weight: 600;
      background: #f0f4ff;
      color: #003580;
      padding: 0.2rem 0.6rem;
      border-radius: 20px;
      letter-spacing: 0.03em;
    }
    .course-fullname {
      font-size: 0.82rem;
      color: #555;
      font-weight: 500;
      margin-bottom: 0.8rem;
      line-height: 1.4;
    }
    .course-desc {
      font-size: 0.84rem;
      color: #555;
      line-height: 1.65;
      margin: 0;
    }

    /* Subjects */
    .course-subjects {
      padding: 0.9rem 1.4rem;
      border-bottom: 1px solid #f0f4ff;
    }
    .subject-label {
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: #888;
      margin-bottom: 0.5rem;
    }
    .subject-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }
    .subject-tag {
      display: flex;
      align-items: center;
      gap: 0.3rem;
      background: #f0f4ff;
      border: 1px solid #dde6f5;
      border-radius: 20px;
      padding: 0.2rem 0.7rem;
      font-size: 0.78rem;
      font-weight: 500;
      color: #003580;
    }

    /* Careers */
    .course-careers {
      padding: 0.9rem 1.4rem;
      flex: 1;
    }
    .career-label {
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: #888;
      margin-bottom: 0.5rem;
    }
    .career-list {
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
    }
    .career-item {
      display: flex;
      align-items: flex-start;
      gap: 0.4rem;
      font-size: 0.81rem;
      color: #444;
      line-height: 1.45;
    }
    .career-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      flex-shrink: 0;
      margin-top: 0.35rem;
    }

    /* Stats Bar at bottom */
    .dept-stats-row {
      display: flex;
      gap: 1rem;
      margin-top: 2rem;
      flex-wrap: wrap;
    }
    .dept-stat-chip {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: #fff;
      border: 1px solid #dde6f5;
      border-radius: 8px;
      padding: 0.7rem 1.1rem;
      font-size: 0.85rem;
      color: #333;
    }
    .dept-stat-chip strong { color: #003580; }

    @media (max-width: 640px) {
      .courses-grid { grid-template-columns: 1fr; }
    }
  `],
  template: `
    <!-- Page Banner -->
    <div class="pg-banner">
      <div class="pg-banner-inner">
        <nav class="pg-breadcrumb">
          <a routerLink="/">Home</a> &rsaquo; Academics &rsaquo; <span>Departments &amp; Courses</span>
        </nav>
        <h1 class="pg-title">Departments &amp; Courses</h1>
      </div>
    </div>

    <div class="pg-body">
      <div class="pg-inner">

        <!-- Introduction -->
        <div class="intro-section">
          <h2 class="pg-sec-title" style="margin-bottom:0.4rem;">Courses We Offer</h2>
          <div class="pg-divider"></div>
          <p>
            <strong>TGSWRDCW, Vikarabad</strong> offers a range of undergraduate programmes across three
            major streams — <strong>Bachelor of Science (B.Sc.)</strong>, <strong>Bachelor of Commerce (B.Com.)</strong>,
            and <strong>Bachelor of Arts (B.A.)</strong> — all affiliated to <strong>Osmania University</strong>.
          </p>
          <p>
            Each programme is carefully structured to provide students with both strong theoretical foundations
            and practical knowledge, preparing them for higher education, competitive examinations, and a wide
            range of career opportunities. All courses are of <strong>3-year duration</strong> and follow the
            Osmania University curriculum and examination pattern.
          </p>
          <div class="dept-stats-row">
            <div class="dept-stat-chip">🎓 <strong>3</strong>&nbsp; Degree Programmes</div>
            <div class="dept-stat-chip">📚 <strong>7</strong>&nbsp; Specialisations</div>
            <div class="dept-stat-chip">🏛️ Affiliated to <strong>Osmania University</strong></div>
            <div class="dept-stat-chip">📅 Duration: <strong>3 Years</strong></div>
          </div>
        </div>

        <!-- Degree Blocks -->
        @for (deg of degrees; track deg.degree) {
          <div class="degree-block">
            <div class="degree-header" [style.background]="deg.color">
              <div class="degree-icon">{{ deg.icon }}</div>
              <div class="degree-info">
                <h2 class="degree-title">{{ deg.degree }} — {{ deg.fullForm }}</h2>
                <p class="degree-subtitle">{{ deg.courses.length }} Specialisation{{ deg.courses.length > 1 ? 's' : '' }} Available</p>
              </div>
            </div>
            <p class="degree-intro">{{ deg.intro }}</p>
            <div class="courses-grid">
              @for (course of deg.courses; track course.code) {
                <div class="course-card">
                  <div class="course-card-top">
                    <div class="course-code-row">
                      <span class="course-code" [style.color]="deg.borderColor">{{ course.code }}</span>
                      <span class="course-duration">3 Years &bull; UG</span>
                    </div>
                    <p class="course-fullname">{{ course.fullName }}</p>
                    <p class="course-desc">{{ course.description }}</p>
                  </div>

                  <div class="course-subjects">
                    <p class="subject-label">Subject Combination</p>
                    <div class="subject-tags">
                      @for (sub of course.subjects; track sub; let i = $index) {
                        <span class="subject-tag">
                          {{ course.subjectIcons[i] }} {{ sub }}
                        </span>
                      }
                    </div>
                  </div>

                  <div class="course-careers">
                    <p class="career-label">Career Prospects</p>
                    <div class="career-list">
                      @for (career of course.careers; track career) {
                        <div class="career-item">
                          <span class="career-dot" [style.background]="deg.borderColor"></span>
                          {{ career }}
                        </div>
                      }
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
        }

      </div>
    </div>
  `,
})
export class DepartmentsCoursesComponent {
  degrees: Degree[] = [
    {
      degree: 'B.Sc.',
      fullForm: 'Bachelor of Science',
      icon: '🔬',
      color: '#003580',
      borderColor: '#003580',
      intro: 'The B.Sc. programme offers science-based specialisations that build analytical, computational, and laboratory skills. These courses open pathways into IT, research, healthcare, and life sciences sectors.',
      courses: [
        {
          code: 'MSCS',
          fullName: 'Mathematics, Statistics & Computer Science',
          subjects: ['Mathematics', 'Statistics', 'Computer Science'],
          subjectIcons: ['📐', '📊', '💻'],
          description: 'A quantitative and computational programme blending mathematical reasoning, statistical analysis, and programming fundamentals. Ideal for students aiming for careers in software, data, or analytics.',
          careers: [
            'Software Developer / Programmer',
            'Data Analyst & Statistician',
            'IT Support & Systems Analyst',
            'Higher Studies: M.Sc. / MCA / MBA',
            'Competitive Exams: SSC, Banking, UPSC',
          ],
          color: '#003580',
        },
        {
          code: 'MPCS',
          fullName: 'Mathematics, Physics & Computer Science',
          subjects: ['Mathematics', 'Physics', 'Computer Science'],
          subjectIcons: ['📐', '⚛️', '💻'],
          description: 'A rigorous science programme combining core physics principles with mathematics and computing. Suitable for students with interest in both research and technology-driven careers.',
          careers: [
            'Software Engineer & IT Professional',
            'Research Assistant / Scientist',
            'Hardware & Embedded Systems',
            'Higher Studies: M.Sc. Physics / M.Tech',
            'DRDO, ISRO & Defence Research',
          ],
          color: '#003580',
        },
        {
          code: 'BZC',
          fullName: 'Botany, Zoology & Chemistry',
          subjects: ['Botany', 'Zoology', 'Chemistry'],
          subjectIcons: ['🌿', '🐾', '🧪'],
          description: 'A life sciences programme covering plant biology, animal science, and chemistry. Best suited for students aspiring towards healthcare, environmental sciences, or postgraduate biology studies.',
          careers: [
            'Biology / Science Teacher',
            'Agricultural & Environmental Officer',
            'Higher Studies: M.Sc. Botany / Zoology',
            'NEET (Medical / Dental Entrance)',
            'Forest & Wildlife Department',
          ],
          color: '#003580',
        },
        {
          code: 'MZC',
          fullName: 'Microbiology, Zoology & Chemistry',
          subjects: ['Microbiology', 'Zoology', 'Chemistry'],
          subjectIcons: ['🦠', '🐾', '🧪'],
          description: 'A specialised life sciences programme focusing on microorganisms, biochemical processes, and zoological study. Graduates are well-prepared for laboratory, healthcare, and research environments.',
          careers: [
            'Microbiologist in Hospitals & Labs',
            'Clinical Lab Technician',
            'Quality Control Analyst — Pharma',
            'Higher Studies: M.Sc. Microbiology',
            'Public Health & Epidemiology',
          ],
          color: '#003580',
        },
      ],
    },
    {
      degree: 'B.Com.',
      fullForm: 'Bachelor of Commerce',
      icon: '📊',
      color: '#8B4513',
      borderColor: '#8B4513',
      intro: 'The B.Com. programme equips students with knowledge of commerce, accounting, finance, and business management. With modern specialisations in technology and analytics, graduates are prepared for the evolving corporate landscape.',
      courses: [
        {
          code: 'B.Com. (CA)',
          fullName: 'Commerce with Computer Applications',
          subjects: ['Accountancy', 'Business Studies', 'Computer Applications'],
          subjectIcons: ['📒', '🏢', '💻'],
          description: 'A commerce programme enriched with computer application skills. Students gain proficiency in accounting software, business management, and IT tools, making them highly employable in both finance and technology sectors.',
          careers: [
            'Accountant & Tally Operator',
            'Data Entry & Office Management',
            'Banking & Financial Services',
            'Higher Studies: MBA / M.Com. / CA / CMA',
            'Government Accounting Departments',
          ],
          color: '#8B4513',
        },
        {
          code: 'B.Com. (BA)',
          fullName: 'Commerce with Business Analytics',
          subjects: ['Commerce', 'Business Studies', 'Business Analytics'],
          subjectIcons: ['📊', '🏢', '📈'],
          description: 'A forward-looking commerce programme integrating business analytics and data-driven decision making. Students learn to interpret business data, create reports, and support strategic decisions in the corporate world.',
          careers: [
            'Business Analyst & MIS Executive',
            'Market Research Analyst',
            'Corporate Finance & Banking',
            'Higher Studies: MBA (Analytics) / M.Com.',
            'E-Commerce & Retail Management',
          ],
          color: '#8B4513',
        },
      ],
    },
    {
      degree: 'B.A.',
      fullForm: 'Bachelor of Arts',
      icon: '🏛️',
      color: '#2e7d32',
      borderColor: '#2e7d32',
      intro: 'The B.A. programme nurtures critical thinking, communication, and an understanding of society, history, and governance. It is the ideal foundation for civil services aspirants, educators, and those pursuing social sciences.',
      courses: [
        {
          code: 'HEP',
          fullName: 'History, Economics & Political Science',
          subjects: ['History', 'Economics', 'Political Science'],
          subjectIcons: ['📜', '💹', '🏛️'],
          description: 'A comprehensive arts programme covering India\'s rich historical heritage, economic principles, and political systems. This combination is widely regarded as the best foundation for UPSC Civil Services and State Government examinations.',
          careers: [
            'Civil Services: IAS, IPS, IFS (UPSC)',
            'State Government Services (TSPSC / APPSC)',
            'History / Civics / Economics Teacher',
            'Journalist & Political Analyst',
            'Higher Studies: M.A. / LLB / MBA',
          ],
          color: '#2e7d32',
        },
      ],
    },
  ];
}
