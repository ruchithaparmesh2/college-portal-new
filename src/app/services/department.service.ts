import { Injectable } from '@angular/core';
import { Department } from '../models/department.model';
import { DEPARTMENTS } from '../data/departments.data';

@Injectable({ providedIn: 'root' })
export class DepartmentService {
  getAll(): Department[] {
    return DEPARTMENTS;
  }

  getBySlug(slug: string): Department | undefined {
    return DEPARTMENTS.find((d) => d.slug === slug);
  }

  getById(id: number): Department | undefined {
    return DEPARTMENTS.find((d) => d.id === id);
  }
}
