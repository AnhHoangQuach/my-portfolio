import type { Person, ProfilePage, WithContext, WebSite } from 'schema-dts'

import { siteConfig, sameAsProfiles } from './site-config'
import { profile } from '@/data/profile'
import { localeUrl } from './metadata'

/**
 * Stable @ids so the graph nodes can reference each other instead of repeating
 * the Person object on every page. Google follows these.
 */
export const SCHEMA_ID = {
  person: `${siteConfig.url}/#person`,
  website: `${siteConfig.url}/#website`,
} as const

/**
 * Everything Google needs to resolve
 * "Quach Hoang Anh" = "Hayes" = Senior Full-Stack & AI Engineer into one entity.
 * `alternateName` is what ties the personal brand to the legal name; `sameAs`
 * is what corroborates it against GitHub and LinkedIn.
 */
export function personSchema(): WithContext<Person> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': SCHEMA_ID.person,
    name: profile.name,
    alternateName: siteConfig.alternateName,
    givenName: profile.firstName,
    familyName: profile.lastName,
    jobTitle: profile.role,
    description: profile.bio,
    url: siteConfig.url,
    image: `${siteConfig.url}/icon-512.png`,
    email: `mailto:${profile.email}`,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'VN',
    },
    nationality: { '@type': 'Country', name: 'Viet Nam' },
    sameAs: sameAsProfiles,
    knowsAbout: [
      'Software Engineering',
      'System Design',
      'Backend Development',
      'Full-Stack Development',
      'AI Engineering',
      'Large Language Models',
      'Retrieval-Augmented Generation',
      'AI Agents',
      'LangChain',
      'LangGraph',
      'Hybrid Search',
      'TypeScript',
      'Python',
      'Go',
      'NestJS',
      'FastAPI',
      'React',
      'Next.js',
      'Microservices',
      'Distributed Systems',
      'Event-Driven Architecture',
      'Apache Kafka',
      'PostgreSQL',
      'Redis',
      'Elasticsearch',
      'Docker',
      'Kubernetes',
      'AWS',
      'CI/CD',
      'Performance Optimization',
    ],
    knowsLanguage: [
      { '@type': 'Language', name: 'Vietnamese' },
      { '@type': 'Language', name: 'English' },
      { '@type': 'Language', name: 'Japanese' },
    ],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Hanoi University of Science and Technology',
      alternateName: 'HUST',
    },
    hasOccupation: {
      '@type': 'Occupation',
      name: profile.role,
      occupationalCategory: '15-1252.00',
      skills: 'RAG, LLM integration, LangChain, LangGraph, NestJS, FastAPI, TypeScript, Python, Kafka, PostgreSQL, Kubernetes, AWS',
    },
  }
}

export function websiteSchema(locale: string): WithContext<WebSite> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SCHEMA_ID.website,
    name: `${profile.name} (${siteConfig.alternateName}) — ${profile.role}`,
    alternateName: siteConfig.domain,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: locale,
    publisher: { '@id': SCHEMA_ID.person },
    author: { '@id': SCHEMA_ID.person },
    copyrightHolder: { '@id': SCHEMA_ID.person },
  }
}

/**
 * The homepage is a profile page about a person — the type Google uses to
 * surface an author/creator panel. `mainEntity` points at the Person node.
 */
export function profilePageSchema(locale: string): WithContext<ProfilePage> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: localeUrl(locale),
    name: `${profile.name} (${siteConfig.alternateName}) — ${profile.role}`,
    description: siteConfig.description,
    inLanguage: locale,
    isPartOf: { '@id': SCHEMA_ID.website },
    mainEntity: { '@id': SCHEMA_ID.person },
    about: { '@id': SCHEMA_ID.person },
  }
}
