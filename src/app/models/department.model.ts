export interface DepartmentImage {
  url: string;
  caption: string;
}

export interface PrincipalDesk {
  name: string;
  designation: string;
  qualification: string;
  photo: string;
  message: string;
}

export interface FacultyMember {
  name: string;
  designation: string;
  qualification: string;
  specialization: string;
  photo: string;
}

export interface Department {
  id: number;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  color: string;
  gradientFrom: string;
  gradientTo: string;
  icon: string;
  established: string;
  students: number;
  faculty: number;
  courses: number;
  images: DepartmentImage[];
  principalDesk: PrincipalDesk;
  facultyMembers: FacultyMember[];
  highlights: string[];
}
