import { siteConfig } from '@/lib/site-config'
import { Profile } from '@/types'

export const profile: Profile = {
  name: 'Quach Hoang Anh',
  firstName: 'Hoang Anh',
  lastName: 'Quach',
  role: siteConfig.jobTitle,
  headline: 'Building software that survives scale.',
  tagline: `${siteConfig.jobTitle} · Viet Nam`,
  bio: 'Full-stack engineer with five years of experience building scalable applications, distributed systems and AI-powered products. Experienced in RAG, LLM integration, AI agents, workflow automation and cloud-native architecture, with a strong background in system design, performance optimization and technical leadership.',
  email: 'hoanganh36.work@gmail.com',
  location: 'Viet Nam',
  resumeUrl: '/resume.pdf',
  yearsOfExperience: 5,
  companyCount: 5,
  certificationCount: 3,
  languageProficiency: 'JLPT N3 (12/2024) · TOEIC 700 (12/2024)',
  education: 'HUST — Software Engineering (07/2018 – 10/2023) · GPA 3.0',
  credentials: 'Professional Scrum Master I (PSM I, 12/2025)',
}
