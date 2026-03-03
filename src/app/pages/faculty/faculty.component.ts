import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';

interface Faculty {
  name: string;
  designation: string;
  qualifications: string;
  image: string;
  dept: string;
}

@Component({
  selector: 'app-faculty',
  standalone: true,
  imports: [RouterLink, NgClass],
  templateUrl: './faculty.component.html',
  styleUrl: './faculty.component.css',
})
export class FacultyComponent {
  selectedDept = 'All';

  faculty: Faculty[] = [
    { name: 'Dr. S. Pavani',              designation: 'Degree Lecturer in English',       qualifications: '',                                          image: 'Dr_S_Pavani.jpg',               dept: 'English' },
    { name: 'Tara V',                     designation: 'Degree Lecturer in Microbiology',   qualifications: '',                                          image: 'tara_v.png',                    dept: 'Microbiology' },
    { name: 'M. Swetha',                  designation: 'Degree Lecturer in Computer Science', qualifications: 'B.Tech, M.Tech, SET',                     image: 'm_swetha.jpg',                  dept: 'Computer Science' },
    { name: 'Dr. G. Sabita',              designation: 'Degree Lecturer in Chemistry',      qualifications: 'Ph.D, M.Sc Chemistry, CSIR NET, M.A Sociology', image: 'dr_g_sabita.jpg',            dept: 'Chemistry' },
    { name: 'Dr. G. Nagalatha',           designation: 'Degree Lecturer in Chemistry',      qualifications: 'Ph.D, M.Sc Chemistry, CSIR-JRF, SET',       image: 'dr_g_nagalatha.jpg',            dept: 'Chemistry' },
    { name: 'Dr. Haleemunnisa',           designation: 'Degree Lecturer in Commerce',       qualifications: 'M.Com, M.Phil, APSET, UGCNET, Ph.D',         image: 'dr_haleemunnisa.jpg',           dept: 'Commerce' },
    { name: 'Dr. P. Arpitha',             designation: 'Degree Lecturer in Commerce',       qualifications: 'M.Com, PGDPM, NET, SET, Ph.D',               image: 'dr_p_arpitha.jpg',              dept: 'Commerce' },
    { name: 'Dr. Deepika Maneli',         designation: 'Degree Lecturer in Botany',         qualifications: 'Msc PhD, B.Ed , MBA Edn Mgt',                 image: 'dr_deepika_maneli.jpg',         dept: 'Botany' },
    { name: 'Shabana Begum',              designation: 'Lecturer in Political Science',      qualifications: 'MA Political Science, SET',                  image: 'shabana_begum.jpg',             dept: 'Political Science' },
    { name: 'Dr. M. Monica',             designation: 'Degree Lecturer in Mathematics',    qualifications: 'Ph.D, M.Sc (Applied Mathematics), SLET',     image: 'dr_m_monica.jpg',               dept: 'Mathematics' },
    { name: 'M. Raveena',                designation: 'Degree Lecturer in Physical Education', qualifications: '',                                       image: 'm_raveena.png',                 dept: 'Physical Education' },
    { name: 'Shilpa Deshpande',          designation: 'Degree Librarian',                  qualifications: '',                                          image: 'shilpa_deshpande.png',          dept: 'Library' },
    { name: 'Dr. Usha Kiran Pemmaraju',  designation: 'Degree Lecturer in Microbiology',   qualifications: '',                                          image: 'dr_usha_kiran_pemmaraju.png',   dept: 'Microbiology' },
    { name: 'K. Aruna',                  designation: 'Degree Lecturer in English',         qualifications: '',                                          image: 'k_aruna.png',                   dept: 'English' },
    { name: 'CH. Sridevi',               designation: 'Degree Lecturer in Telugu',          qualifications: 'MA, B.Ed',                                  image: 'ch_sridevi.jpg',                dept: 'Telugu' },
    { name: 'P. Mounika',                designation: 'Degree Lecturer in Economics',       qualifications: 'M.A Economics',                             image: 'p_mounika.jpg',                 dept: 'Economics' },
    { name: 'P. Bhavani',                designation: 'Degree Lecturer in Zoology',         qualifications: 'M.Sc Zoology, SET, B.Ed, (Ph.D)',            image: 'p_bhavani.jpg',                 dept: 'Zoology' },
    { name: 'Banda Anuradha',            designation: 'Degree Lecturer in Computer Science', qualifications: 'MCA, TS-SET',                              image: 'banda_anuradha.jpg',            dept: 'Computer Science' },
    { name: 'Dr. K. Andalu',             designation: 'Degree Lecturer',                   qualifications: '',                                          image: 'dr_k_andalu.jpg',               dept: 'Other' },
    { name: 'Tulsi Biswas',              designation: 'Degree Lecturer in English',         qualifications: 'MA, MSc (Y&VE), BEd, SET, (Ph.D)',          image: 'tulsi_Biswas.jpg',              dept: 'English' },
    { name: 'Machamoni Sreelatha',        designation: 'Degree Lecturer in Zoology',         qualifications: '',                                          image: 'Machamoni_Sreelatha.png',        dept: 'Zoology' },
    { name: 'Dr. Kasaram Manasa',         designation: 'Degree Lecturer in Commerce',        qualifications: 'M.Com, PGDBM, NET, SET, Ph.D',              image: 'Kasaram_Manasa.jpg',             dept: 'Commerce' },
    { name: 'Pallerla Mounika',           designation: 'Degree Lecturer in Statistics',      qualifications: 'MSc (Applied Statistics), SET, B.Ed',        image: 'Pallerla_Mounika.jpg',           dept: 'Statistics' },
    { name: 'Morigala Shruthi',           designation: 'Degree Lecturer in History',         qualifications: 'MA (History)',                              image: 'Morigala_Shruthi.jpg',           dept: 'History' },
    { name: 'Mandapati Sunitha',          designation: 'Degree Lecturer in Physics',         qualifications: 'M.Sc (Physics)',                            image: 'Mandapati_Sunitha.jpg',          dept: 'Physics' },
    { name: 'Dr.Sunitha Neetoori',        designation: 'Degree Lecturer in Telugu',         qualifications: 'MA (Telugu) B.Ed,NET,SET,Ph.D',              image: 'Dr_Sunitha_Neetoori.jpg',         dept: 'Telugu' },
  ];

  get departments(): string[] {
    const depts = ['All', ...new Set(this.faculty.map(f => f.dept))];
    return depts;
  }

  get filtered(): Faculty[] {
    return this.selectedDept === 'All'
      ? this.faculty
      : this.faculty.filter(f => f.dept === this.selectedDept);
  }

  setDept(dept: string) {
    this.selectedDept = dept;
  }

  getDeptCount(dept: string): number {
    return this.faculty.filter(f => f.dept === dept).length;
  }

  initials(name: string): string {
    return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
  }
}
