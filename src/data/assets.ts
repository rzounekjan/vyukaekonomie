const base = import.meta.env.BASE_URL || '/';

export const ASSETS = {
  heroClassroom: `${base}src/assets/images/hero_classroom_economics_1798518555730.jpg`,
  teacherKarel: `${base}src/assets/images/teacher_karel_avatar_1798518555026.jpg`,
  companyOffice: `${base}src/assets/images/company_office_modern_1798518555392.jpg`,
} as const;
