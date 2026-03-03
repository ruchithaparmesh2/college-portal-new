import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-rules-regulations',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="pg-banner">
      <div class="pg-banner-inner">
        <nav class="pg-breadcrumb"><a routerLink="/">Home</a> &rsaquo; Student Support &rsaquo; <span>Rules &amp; Regulations</span></nav>
        <h1 class="pg-title">Rules &amp; Regulations</h1>
      </div>
    </div>
    <div class="pg-body">
      <div class="pg-inner">
        <div class="pg-section">
          <h2 class="pg-sec-title">Rules &amp; Regulations</h2>
          <div class="pg-divider"></div>
          <div class="coming-soon">
            <span class="cs-icon">📜</span>
            <h3>Content Being Updated</h3>
            <p>The college rules, code of conduct, and residential guidelines will be published here shortly.</p>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class RulesRegulationsComponent {}
