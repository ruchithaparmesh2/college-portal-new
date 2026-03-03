import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admissions',
  standalone: true,
  imports: [RouterLink],
  styles: [`

    /* Main Image */
    .main-img-wrap {
      width: 100%;
      max-height: 340px;
      overflow: hidden;
      border-radius: 10px;
      margin-bottom: 2rem;
      position: relative;
      box-shadow: 0 4px 20px rgba(0,53,128,0.15);
    }
    .main-img-wrap img {
      width: 100%;
      height: 340px;
      object-fit: cover;
      display: block;
    }
    .main-img-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to right, rgba(0,32,96,0.7) 0%, transparent 60%);
      display: flex;
      align-items: center;
      padding: 2rem 2.5rem;
    }
    .main-img-text h3 {
      font-family: 'Playfair Display', serif;
      font-size: 1.8rem;
      color: #000;
      margin-bottom: 0.5rem;
    }
    .main-img-text p {
      color: rgba(255,255,255,0.85);
      font-size: 0.95rem;
      max-width: 380px;
      line-height: 1.6;
    }

    /* Two-col layout */
    .two-col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
      margin-bottom: 1.5rem;
    }
    @media (max-width: 720px) { .two-col { grid-template-columns: 1fr; } }

    .side-img {
      width: 100%;
      height: 200px;
      object-fit: cover;
      border-radius: 8px;
      border: 3px solid #dde6f5;
      display: block;
    }
    .side-img-caption {
      text-align: center;
      font-size: 0.78rem;
      color: #666;
      margin-top: 0.4rem;
      font-style: italic;
    }

    /* Step process */
    .steps { display: flex; flex-direction: column; gap: 0; }
    .step {
      display: flex;
      gap: 1.2rem;
      position: relative;
      padding-bottom: 1.5rem;
    }
    .step::before {
      content: '';
      position: absolute;
      left: 19px;
      top: 40px;
      bottom: 0;
      width: 2px;
      background: #dde6f5;
    }
    .step:last-child { padding-bottom: 0; }
    .step:last-child::before { display: none; }
    .step-num {
      flex-shrink: 0;
      width: 40px;
      height: 40px;
      background: #003580;
      color: #fff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.9rem;
      z-index: 1;
    }
    .step-body { padding-top: 0.4rem; flex: 1; }
    .step-title {
      font-family: 'Inter', sans-serif;
      font-weight: 700;
      color: #002060;
      font-size: 0.95rem;
      margin-bottom: 0.3rem;
    }
    .step-desc { color: #555; font-size: 0.87rem; line-height: 1.65; margin: 0; }

    /* Eligibility box */
    .elig-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    @media (max-width: 640px) { .elig-grid { grid-template-columns: 1fr; } }

    .elig-card {
      background: #f7f9ff;
      border: 1px solid #dde6f5;
      border-left: 5px solid #003580;
      border-radius: 8px;
      padding: 1.2rem 1.3rem;
    }
    .elig-card h4 {
      font-family: 'Inter', sans-serif;
      font-size: 0.9rem;
      font-weight: 700;
      color: #002060;
      margin-bottom: 0.5rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .elig-card p { color: #555; font-size: 0.85rem; line-height: 1.65; margin: 0; }

    /* Documents list */
    .doc-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 0.8rem;
    }
    .doc-item {
      display: flex;
      align-items: flex-start;
      gap: 0.7rem;
      background: #f7f9ff;
      border: 1px solid #dde6f5;
      border-radius: 8px;
      padding: 0.9rem 1rem;
      font-size: 0.87rem;
      color: #333;
      line-height: 1.5;
    }
    .doc-icon {
      flex-shrink: 0;
      width: 30px;
      height: 30px;
      background: #003580;
      color: #fff;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.9rem;
    }

    /* Note box */
    .note-box {
      background: #fff8e1;
      border: 1px solid #ffe082;
      border-left: 5px solid #c8900a;
      border-radius: 8px;
      padding: 1.1rem 1.3rem;
      font-size: 0.87rem;
      color: #5a4000;
      line-height: 1.7;
    }
    .note-box strong { color: #c8900a; }

  `],
  template: `
    <!-- Page Banner -->
    <div class="pg-banner">
      <div class="pg-banner-inner">
        <nav class="pg-breadcrumb">
          <a routerLink="/">Home</a> &rsaquo; Academics &rsaquo; <span>Admissions</span>
        </nav>
        <h1 class="pg-title">Admissions</h1>
      </div>
    </div>

    <div class="pg-body">
      <div class="pg-inner">


        <!-- Main Banner Image -->
        <div class="main-img-wrap">
          <img src="https://picsum.photos/seed/admissions-main/1200/340" alt="Admissions" />
          <div class="main-img-overlay">
            <div class="main-img-text">
              <h3>Join Our College</h3>
              <p>Applications open for the academic year 2025–26. Begin your journey towards a brighter future with us.</p>
            </div>
          </div>
        </div>

        <!-- Overview -->
        <div class="pg-section">
          <h2 class="pg-sec-title">Admission Process</h2>
          <div class="pg-divider"></div>
          <p>
            Admissions to <strong>TGSWRDCW, Vikarabad</strong> are conducted annually under the guidelines
            of the <strong>Telangana Social Welfare Residential Educational Institutions Society (TGSWREIS)</strong>.
            The college is committed to providing free residential higher education exclusively to women from
            Scheduled Caste (SC), Scheduled Tribe (ST), Backward Class (BC), and Minority communities.
            The admission process is transparent, merit-based, and designed to ensure equal opportunity for all eligible candidates.
          </p>

          <!-- Step-by-step process -->
          <div class="steps" style="margin-top: 1.5rem;">
            @for (s of steps; track s.num) {
              <div class="step">
                <div class="step-num">{{ s.num }}</div>
                <div class="step-body">
                  <p class="step-title">{{ s.title }}</p>
                  <p class="step-desc">{{ s.desc }}</p>
                </div>
              </div>
            }
          </div>
        </div>

        <!-- Eligibility -->
        <div class="pg-section">
          <h2 class="pg-sec-title">Eligibility &amp; Selection Criteria</h2>
          <div class="pg-divider"></div>
          <p style="margin-bottom:1.2rem;">
            To be considered for admission, candidates must satisfy the following eligibility conditions.
            Selection is based on merit in the qualifying examination and the guidelines set by TGSWREIS.
          </p>
          <div class="elig-grid">
            @for (e of eligibility; track e.title) {
              <div class="elig-card">
                <h4>{{ e.icon }} {{ e.title }}</h4>
                <p>{{ e.desc }}</p>
              </div>
            }
          </div>

        </div>

        <!-- Required Documents -->
        <div class="pg-section">
          <h2 class="pg-sec-title">Required Documents</h2>
          <div class="pg-divider"></div>
          <p style="margin-bottom:1.2rem;">
            Candidates must carry the following original documents along with one set of self-attested
            photocopies at the time of admission. Incomplete documentation may result in cancellation of admission.
          </p>
          <div class="doc-grid">
            @for (d of documents; track d.label) {
              <div class="doc-item">
                <div class="doc-icon">{{ d.icon }}</div>
                <span>{{ d.label }}</span>
              </div>
            }
          </div>
        </div>

        <!-- Important Note -->
        <div class="pg-section">
          <h2 class="pg-sec-title">Important Note</h2>
          <div class="pg-divider"></div>
          <div class="note-box">
            <strong>&#9888; Please Read Carefully:</strong> Admissions are strictly governed by TGSWREIS norms.
            The college reserves the right to cancel admission at any stage if any submitted document is found
            to be false or forged. Candidates are advised to apply through the official TGSWREIS portal only.
            For queries, contact the college administrative office directly during working hours (9:00 AM – 5:00 PM,
            Monday to Saturday).
          </div>
        </div>

      </div>
    </div>
  `,
})
export class AdmissionsComponent {
  steps = [
    {
      num: '1',
      title: 'Check Eligibility',
      desc: 'Ensure you meet the academic qualifications, community category, and income criteria set by TGSWREIS before applying.',
    },
    {
      num: '2',
      title: 'Online Application',
      desc: 'Visit the official TGSWREIS website and fill in the online application form with accurate personal and academic details.',
    },
    {
      num: '3',
      title: 'Document Submission',
      desc: 'Upload scanned copies of all required documents as specified. Carry originals for verification at the college.',
    },
    {
      num: '4',
      title: 'Merit List & Selection',
      desc: 'Candidates are selected based on marks scored in the qualifying examination and community reservation as per TGSWREIS norms.',
    },
    {
      num: '5',
      title: 'Reporting & Enrolment',
      desc: 'Selected candidates must report to the college on the stipulated date with original documents to complete the enrolment process.',
    },
  ];

  eligibility = [
    {
      icon: '🎓',
      title: 'Academic Qualification',
      desc: 'Candidates must have passed or be appearing for the Intermediate (10+2) or equivalent examination with a minimum of 40% marks in the qualifying examination.',
    },
    {
      icon: '👩',
      title: 'Gender',
      desc: 'Admissions are open exclusively to women candidates. The college is a women-only residential institution.',
    },
    {
      icon: '📋',
      title: 'Community Category',
      desc: 'Candidates must belong to SC, ST, BC, or Minority communities as per Government of Telangana norms and must possess a valid caste certificate.',
    },
    {
      icon: '💰',
      title: 'Income Criteria',
      desc: 'Family annual income must be within the limit prescribed by TGSWREIS. A valid income certificate issued by a competent authority is mandatory.',
    },
    {
      icon: '🏠',
      title: 'Residential',
      desc: 'Candidates must be willing to reside in the college hostel throughout the academic year, as the institution is fully residential.',
    },
    {
      icon: '🌍',
      title: 'Domicile',
      desc: 'Preference is given to candidates who are residents of Telangana State. Local area candidates from the Vikarabad district are given due priority.',
    },
  ];

  documents = [
    { icon: '📄', label: 'SSC (10th) Marks Memo — Original & Photocopy' },
    { icon: '📄', label: 'Intermediate (10+2) Marks Memo — Original & Photocopy' },
    { icon: '📋', label: 'Transfer Certificate (TC) from previous institution' },
    { icon: '📋', label: 'Bonafide Certificate from previous institution' },
    { icon: '🏷️', label: 'Valid Caste Certificate issued by competent authority' },
    { icon: '💰', label: 'Valid Income Certificate issued by MRO or equivalent' },
    { icon: '🪪', label: 'Aadhaar Card — Original & Photocopy' },
    { icon: '🖼️', label: 'Recent Passport Size Photographs (2 copies)' },
  ];
}
