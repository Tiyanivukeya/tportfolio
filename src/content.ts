// Edit your details here. Empty values are hidden on the site.
export const me = { name: '', email: '', linkedin: '', github: '' }

// Free Unsplash photos. To use your own, put files in /public and write '/file.jpg'.
const u = (id: string) => `https://unsplash.com/photos/${id}/download?force=true&w=2000`
export const photos = { hero: u('Gj65Pxd3IVo'), about: u('lJhNS9FoQ8Q'), drive: u('TPVdUFZrP1A'), contact: u('GFps-3F2TE8') }

export type Project = { name: string; line: string; text: string; tone: string; tech: string[]; image?: string; live?: string; code?: string }
export const projects: Project[] = [
  { name: 'Fintrack', line: 'Money, in clear view.', tone: '#10201c', tech: [],
    text: 'A financial management platform for tracking transactions, budgets and savings goals.' },
  { name: 'Sfunda Sonke', line: 'We all learn.', tone: '#241c10', tech: [],
    text: 'A South African educational platform designed to provide learning resources, past papers, academic progress and educational support.' },
  { name: 'Evently', line: 'Find your next room.', tone: '#141a2a', tech: [],
    text: 'An event discovery and management platform.' },
]
export const skills = [
  ['Languages', 'Java, Kotlin, JavaScript, Python'],
  ['Interfaces', 'React, React Native'],
  ['Services and data', 'Spring Boot, PostgreSQL'],
  ['Workflow', 'Git'],
]
export const journey = [
  ['Education', 'Studying a Bachelor of Information Technology in Business Systems in South Africa.'],
  ['Projects', 'Building Fintrack, Sfunda Sonke and Evently around real needs: money, learning and events.'],
  ['Growth', 'Deepening full-stack and mobile development, one shipped improvement at a time.'],
  ['Interests', 'Software engineering, AI and automation, business systems and user experience.'],
  ['Next', 'A career as a software engineer, building products that make an impact.'],
]
