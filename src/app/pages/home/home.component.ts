import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  stats = [
    { value: '2016', label: 'Established' },
    { value: '7+', label: 'Departments' },
    { value: '500+', label: 'Students' },
    { value: 'OU', label: 'Affiliated University' },
  ];

  quickLinks = [
    { icon: '🏛️', label: 'About College', route: '/about-college' },
    { icon: '🎯', label: 'Vision & Mission', route: '/vision-mission' },
    { icon: '📋', label: 'Admissions', route: '/admissions' },
    { icon: '📚', label: 'Departments', route: '/departments-courses' },
    { icon: '📜', label: 'Rules & Regulations', route: '/rules-regulations' },
    { icon: '🏆', label: 'Achievements', route: '/achievements' },
  ];
}
