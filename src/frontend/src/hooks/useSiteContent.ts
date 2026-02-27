export interface SiteContent {
  heroHeadline: string;
  heroSubheadline: string;
  heroTagline: string;
  heroDescription: string;
  heroCtaLabel: string;

  stats: Array<{ value: string; label: string }>;

  aboutIntro: string;
  aboutBullets: string[];

  teacherName: string;
  teacherTitle: string;
  teacherQualifications: string[];

  courses: Array<{ icon: string; grade: string; subject: string; boards: string }>;

  testimonials: Array<{ name: string; role: string; text: string; rating: number }>;

  ctaHeading: string;
  ctaParagraph: string;
}

export const defaultSiteContent: SiteContent = {
  heroHeadline: 'COGNITIVE MATH',
  heroSubheadline: 'ONLINE CLASS',
  heroTagline: 'Strengthening Math Through Cognitive Learning',
  heroDescription:
    'Expert math tutoring with a focus on deep understanding, concept clarity, and individual attention. CBSE, ICSE & Matric boards. Morning & Evening sessions available.',
  heroCtaLabel: 'Book Free 1-Day Demo',

  stats: [
    { value: '500+', label: 'Students Taught' },
    { value: '8', label: 'Grade Levels' },
    { value: '3', label: 'Boards Covered' },
    { value: '95%', label: 'Score Improvement' },
  ],

  aboutIntro:
    'Cognitive Math Online Class is dedicated to delivering high-quality mathematics education that goes beyond rote learning. We believe every student can excel in math when taught with the right approach.',

  aboutBullets: [
    'Focus on conceptual understanding over memorization',
    'Personalized attention for each student',
    'Special support for slow learners',
    'Regular assessments and detailed feedback',
    'Parent communication and progress updates',
  ],

  teacherName: 'Math Teacher',
  teacherTitle: 'Founder & Lead Educator',

  teacherQualifications: [
    'B.Sc. / B.Ed. in Mathematics',
    'Expert in CBSE, ICSE & State Board curriculum',
    '10+ years of teaching experience',
    'Specialization in Olympiad preparation',
    'Cognitive learning methodology expert',
  ],

  courses: [
    { icon: '📐', grade: 'Grade 5–8', subject: 'Foundation Maths', boards: 'CBSE / ICSE / Matric' },
    { icon: '📊', grade: 'Grade 9–10', subject: 'Secondary Maths', boards: 'CBSE / ICSE / Matric' },
    { icon: '∫', grade: 'Grade 11–12', subject: 'Advanced Maths', boards: 'CBSE / ICSE' },
    { icon: '🏆', grade: 'Grade 5–8', subject: 'Olympiad Prep', boards: 'IMO / NSO' },
    { icon: '📚', grade: 'Grade 5–8', subject: 'Reading Practice', boards: 'All Boards' },
    { icon: '👤', grade: 'All Grades', subject: 'One-on-One Classes', boards: 'Flexible Timing' },
  ],

  testimonials: [
    {
      name: 'Priya Sharma',
      role: 'Parent of Grade 8 Student',
      text: "My daughter's math scores improved dramatically. The teacher explains concepts so clearly!",
      rating: 5,
    },
    {
      name: 'Rahul Verma',
      role: 'Grade 10 Student',
      text: 'I used to fear math. Now I actually enjoy solving problems. The cognitive approach really works.',
      rating: 5,
    },
    {
      name: 'Anita Patel',
      role: 'Parent of Grade 6 Student',
      text: 'Excellent teaching methodology. My son went from failing to scoring 90+ in just 3 months.',
      rating: 5,
    },
  ],

  ctaHeading: 'Ready to Excel in Mathematics?',
  ctaParagraph:
    'Book a free 1-day demo class and experience our unique cognitive learning approach firsthand. No commitment required!',
};

const STORAGE_KEY = 'siteContent';

export function useSiteContent(): SiteContent {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSiteContent;
    const parsed = JSON.parse(raw) as Partial<SiteContent>;
    // Merge with defaults so new fields always have a value
    return { ...defaultSiteContent, ...parsed };
  } catch {
    return defaultSiteContent;
  }
}

export function saveSiteContent(content: SiteContent): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
}
