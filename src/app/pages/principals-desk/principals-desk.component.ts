import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-principals-desk',
  standalone: true,
  imports: [RouterLink],
  styles: [`
    .principal-card {
      display: flex;
      gap: 2.5rem;
      align-items: flex-start;
    }
    .principal-photo-wrap {
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.6rem;
      margin-top: 2.5rem;
    }
    .principal-photo {
      width: 200px;
      height: 230px;
      object-fit: cover;
      object-position: top;
      border-radius: 8px;
      border: 4px solid #003580;
      box-shadow: 0 4px 16px rgba(0,53,128,0.15);
      display: block;
    }
    .principal-name {
      font-family: 'Inter', sans-serif;
      font-size: 0.9rem;
      font-weight: 700;
      color: #002060;
      text-align: center;
    }
    .principal-role {
      font-size: 0.78rem;
      color: #c8900a;
      font-weight: 600;
      text-align: center;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .message-body { flex: 1; }
    .quote-mark {
      font-size: 4rem;
      color: #c8900a;
      font-family: 'Playfair Display', serif;
      line-height: 1;
      margin-bottom: -0.5rem;
      display: block;
    }
    .message-text {
      color: #444;
      font-size: 0.95rem;
      line-height: 1.85;
      margin-bottom: 1rem;
    }
    .message-sign {
      border-top: 2px solid #dde6f5;
      padding-top: 1rem;
      margin-top: 1rem;
    }
    .sign-name {
      font-family: 'Playfair Display', serif;
      font-size: 1.1rem;
      color: #002060;
      font-weight: 700;
    }
    .sign-title {
      font-size: 0.82rem;
      color: #666;
      margin-top: 0.2rem;
    }
    /* Previous Principals Table */
    .prev-table-wrap {
      overflow-x: auto;
    }
    .prev-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9rem;
    }
    .prev-table thead {
      background: #003580;
      color: #fff;
    }
    .prev-table thead th {
      padding: 0.85rem 1.1rem;
      text-align: left;
      font-weight: 600;
      font-family: 'Inter', sans-serif;
      letter-spacing: 0.03em;
    }
    .prev-table tbody tr {
      border-bottom: 1px solid #dde6f5;
      transition: background 0.15s;
    }
    .prev-table tbody tr:last-child { border-bottom: none; }
    .prev-table tbody tr:hover { background: #f0f4ff; }
    .prev-table tbody td {
      padding: 0.85rem 1.1rem;
      color: #333;
      vertical-align: middle;
    }
    .sl-no {
      font-weight: 700;
      color: #003580;
      width: 50px;
    }
    .tenure-badge {
      display: inline-block;
      background: #e8f0fe;
      color: #003580;
      font-size: 0.78rem;
      font-weight: 600;
      padding: 0.2rem 0.6rem;
      border-radius: 4px;
    }
    .present-badge {
      background: #e6f4ea;
      color: #2e7d32;
    }
    @media (max-width: 640px) {
      .principal-card { flex-direction: column; align-items: center; }
      .principal-photo { width: 160px; height: 185px; }
    }
  `],
  template: `
    <div class="pg-banner">
      <div class="pg-banner-inner">
        <nav class="pg-breadcrumb">
          <a routerLink="/">Home</a> &rsaquo; About Us &rsaquo; <span>Principal's Desk</span>
        </nav>
        <h1 class="pg-title">Principal's Desk</h1>
      </div>
    </div>

    <div class="pg-body">
      <div class="pg-inner">
        <div class="pg-section">
          <h2 class="pg-sec-title">Message from the Principal</h2>
          <div class="pg-divider"></div>

          <div class="principal-card">

            <!-- Photo -->
            <div class="principal-photo-wrap">
              <img src="assets/principal.jpg" alt="Principal" class="principal-photo" />
              <p class="principal-name">Principal</p>
              <p class="principal-role">TGSWRDCW, Vikarabad</p>
            </div>

            <!-- Message -->
            <div class="message-body">
              <span class="quote-mark">&ldquo;</span>

              <p class="message-text">
                Dear Students, Faculty, and Well-wishers,
              </p>
              <p class="message-text">
                It is my privilege and honour to serve as the Principal of
                <strong>Telangana Social Welfare Residential Degree College for Women, Vikarabad</strong>.
                This institution is not merely a place of learning — it is a home that nurtures
                dreams, builds character, and shapes futures.
              </p>
              <p class="message-text">
                We are deeply committed to providing every student with an environment where she
                can grow academically, emotionally, and socially. Our students come from
                backgrounds where opportunities have been limited, but their determination and
                spirit are limitless. It is our duty — and our greatest joy — to ensure that
                no barrier stands between them and their potential.
              </p>
              <p class="message-text">
                I encourage every student to embrace learning with curiosity and courage, to
                uphold the values of integrity and compassion, and to step forward as the
                confident leaders our society needs. The world is waiting for you, and
                this college will always be your strongest foundation.
              </p>
              <p class="message-text">
                Together, let us make this institution a beacon of excellence, inclusion, and hope.
              </p>

              <div class="message-sign">
                <p class="sign-name">The Principal</p>
                <p class="sign-title">TGSWRDCW, Vikarabad &nbsp;|&nbsp; Affiliated to Osmania University</p>
              </div>
            </div>

          </div>
        </div>

        <!-- Previous Principals -->
        <div class="pg-section">
          <h2 class="pg-sec-title">Previous Principals</h2>
          <div class="pg-divider"></div>
          <div class="prev-table-wrap">
            <table class="prev-table">
              <thead>
                <tr>
                  <th>Sl. No.</th>
                  <th>Name</th>
                  <th>From</th>
                  <th>To</th>
                </tr>
              </thead>
              <tbody>
                @for (p of previousPrincipals; track p.sl) {
                  <tr>
                    <td class="sl-no">{{ p.sl }}</td>
                    <td><strong>{{ p.name }}</strong></td>
                    <td><span class="tenure-badge">{{ p.from }}</span></td>
                    <td>
                      <span class="tenure-badge" [class.present-badge]="p.to === 'Present'">
                        {{ p.to }}
                      </span>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  `,
})
export class PrincipalsDeskComponent {
  previousPrincipals = [
    { sl: 1, name: 'Mrs. V. Arundhathi',  from: '15-08-2016', to: '05-07-2017'  },
    { sl: 2, name: 'Mr. Samuel Pally',    from: '06-07-2017', to: '31-10-2019'  },
    { sl: 3, name: 'Dr. G. Vanajatha',    from: '01-11-2019', to: '02-12-2020'  },
    { sl: 4, name: 'Mrs. Haleemunnisa',       from: '03-12-2020', to: '03-08-2022'  },
    { sl: 5, name: 'Dr. K. Srinivasa Sharma', from: '04-08-2022', to: '31-07-2024'  },
    { sl: 6, name: 'Dr. Vijaya Kota',         from: '01-08-2024', to: 'Present'     },
  ];
}
