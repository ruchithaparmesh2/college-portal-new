import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-previous-principals',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="pg-banner">
      <div class="pg-banner-inner">
        <nav class="pg-breadcrumb"><a routerLink="/">Home</a> &rsaquo; About Us &rsaquo; <span>Previous Principals</span></nav>
        <h1 class="pg-title">Previous Principals</h1>
      </div>
    </div>
    <div class="pg-body">
      <div class="pg-inner">
        <div class="pg-section">
          <h2 class="pg-sec-title">List of Previous Principals</h2>
          <div class="pg-divider"></div>
          <div class="coming-soon">
            <span class="cs-icon">📋</span>
            <h3>Content Being Updated</h3>
            <p>Details of previous principals of the college will be published here shortly.</p>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class PreviousPrincipalsComponent {}
