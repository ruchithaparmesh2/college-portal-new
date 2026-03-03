import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DepartmentService } from '../../services/department.service';
import { Department } from '../../models/department.model';

@Component({
  selector: 'app-department-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './department-detail.component.html',
  styleUrl: './department-detail.component.css',
})
export class DepartmentDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private deptService = inject(DepartmentService);

  department: Department | undefined;
  allDepartments: Department[] = [];
  selectedImage: string | null = null;

  ngOnInit(): void {
    this.allDepartments = this.deptService.getAll();
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('id') ?? '';
      this.department = this.deptService.getBySlug(slug);
      this.selectedImage = null;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  openLightbox(url: string): void {
    this.selectedImage = url;
  }

  closeLightbox(): void {
    this.selectedImage = null;
  }
}
