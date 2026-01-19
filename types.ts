export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface ProjectItem {
  title: string;
  category: string;
  tech: string[];
  description: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  label: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  gpa: string;
}