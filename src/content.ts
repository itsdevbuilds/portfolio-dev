// Single source of truth for every word on the site, taken from the previous
// one-page resume (About since rewritten); edit here, not in components.

export const profile = {
  name: 'Dev Kumar',
  photo: 'dev-kumar.png',
  role: 'Software Development Engineer II',
  location: 'Delhi, India',
  status: 'Open to opportunities',
  email: 'devkumar6575@gmail.com',
  github: 'https://github.com/itsdevbuilds',
  linkedin: 'https://www.linkedin.com/in/dev-kumar-70a41a19b',
  resume: 'Dev_Kumar_Resume.pdf',
}

export const about =
  "I've spent four years building production backends at Wadhwani AI. There I built a FastAPI platform that serves 100K+ users and asynchronous processing pipelines on RabbitMQ. Designing data-intensive systems is the work I like best. I write frontends in React and Next.js too. Outside work, most of what I read is about system design. I also build full-stack apps and browser games, including ChessBlunderAI, LifeGrid and Salvo."

// The About tile's share of the text above (its first and third sentences; the
// second's 100K+ is already on the Impact tile). The dialog shows it all.
export const aboutLede =
  "I've spent four years building production backends at Wadhwani AI. Designing data-intensive systems is the work I like best."

export type Job = {
  title: string
  org: string
  place?: string
  start: string
  end: string
  bullets: string[]
}

export const jobs: Job[] = [
  {
    title: 'Software Development Engineer II',
    org: 'Wadhwani AI',
    place: 'Delhi, India',
    start: '01/2026',
    end: 'Present',
    bullets: [
      'Designed a pluggable third-party status reporting system over RabbitMQ, with one sender per consumer and per-reporter delivery tracking. Added bounded consumer retries and rate-limited sends to partner APIs, and built senders for multiple partners.',
      'Architected and shipped a production-grade FastAPI backend from the ground up, implementing JWT authentication, role-based access control, and configurable workflows, handling a load of 100K+ users.',
      'Engineered a storage abstraction layer that decouples application logic from vendor-specific APIs, enabling ownership-scoped presigned URLs for direct-to-storage uploads in GCS, S3, and MinIO through a unified pluggable interface.',
      'Architected an asynchronous processing pipeline using RabbitMQ with consumer-specific routing and independently deployable workers, coordinating multi-stage processing through an explicit lifecycle state machine.',
      'Architected and implemented a period-over-period comparison engine across backend and frontend, consolidating duplicated classification logic into a shared builder that reduced code duplication and eliminated inconsistencies in live-data results.',
    ],
  },
  {
    title: 'Software Development Engineer I',
    org: 'Wadhwani AI',
    place: 'Delhi, India',
    start: '01/2023',
    end: '12/2025',
    bullets: [
      'Implemented time-window-based scheduling with multi-stage validation and a database-level exclusion constraint to prevent overlapping active windows, maintaining 100% backward compatibility during live rollouts.',
      'Automated content ingestion by replacing manual database insertions with a Python API-driven pipeline using rate-limited and throttled requests, reducing manual effort while preventing server overload.',
      'Strengthened API and database-level validation through schema constraints and cross-field validation, reducing data-integrity issues by 30% across new workflows.',
      'Implemented metric-based reclassification system for 1.8M+ records.',
    ],
  },
  {
    title: 'Software Engineering Intern',
    org: 'Saviynt Technology',
    start: '02/2022',
    end: '05/2022',
    bullets: [
      'Resolved customer-reported issues via Jira using Groovy scripting and JUnit testing; worked with Freshdesk, MySQL, Tomcat, and AWS.',
      'Earned IGA100 and IGA200 certifications in Identity Governance and Administration.',
    ],
  },
]

// Headline numbers, each pointing back at the sentence it comes from.
export const stats = [
  { value: '4 yrs', label: 'building production backends', source: about },
  { value: '100K+', label: 'users on a FastAPI backend', source: jobs[0].bullets[1] },
  { value: '1.8M+', label: 'records reclassified', source: jobs[1].bullets[3] },
  { value: '30%', label: 'fewer data-integrity issues', source: jobs[1].bullets[2] },
]

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'C++', 'SQL'] },
  { group: 'Frameworks', items: ['React', 'FastAPI', 'Next.js', 'Django', 'PostgreSQL', 'Material UI', 'TailwindCSS'] },
  { group: 'Tools', items: ['Git', 'GCP', 'AWS', 'Docker', 'Kubernetes', 'MongoDB'] },
]

export type Project = {
  id: string
  name: string
  summary: string
  blurb?: string // shorter summary for the grid tile, which has room for about three lines
  bullets?: string[]
  tags: string[]
  code: string
  live: string
}

export const projects: Project[] = [
  {
    id: 'chessblunderai',
    name: 'ChessBlunderAI',
    summary: 'Grades every chess move by centipawn loss and explains why it failed.',
    bullets: [
      'Engineered a chess analysis service (FastAPI + python-chess) grading each move by centipawn loss, running three Stockfish evaluations per ply to isolate player-attributable loss and classify it across six accuracy tiers.',
      'Built a rules-based explanation engine that diagnoses why a move failed — missed forced mate, allowed mate, hung piece (via attacker/defender counting and exchange simulation), king exposure — in prioritized order, with no LLM in the path.',
      'Added a Groq LLaMA-3.3-70B coaching endpoint over the analysis payload; containerized the backend with Stockfish and served a React + Vite move-replay UI with board annotations.',
    ],
    tags: ['FastAPI', 'python-chess', 'Stockfish', 'React', 'Vite', 'Docker'],
    code: 'https://github.com/itsdevbuilds/ChessBlunderAI',
    live: 'https://chess-blunder-ai.vercel.app/',
  },
  {
    id: 'lifegrid',
    name: 'LifeGrid',
    summary: 'Personal life-logging web app for tracking how each hour is spent, with daily reflections and insights.',
    blurb: 'Logs how each hour of the day is spent, with daily reflections.',
    tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'TypeScript'],
    code: 'https://github.com/itsdevbuilds/LifeGrid',
    live: 'https://life-grid-eight.vercel.app',
  },
  {
    id: 'salvo',
    name: 'Salvo',
    summary: 'Fast, modern browser Battleship: play a smart AI, drag-and-drop fleet placement, mobile-friendly, installable as a PWA, no sign-up.',
    blurb: 'Browser Battleship against a smart AI. Installable, no sign-up.',
    tags: ['React', 'TypeScript', 'PWA', 'Game AI'],
    code: 'https://github.com/itsdevbuilds/Salvo',
    live: 'https://salvo-beige.vercel.app/',
  },
  {
    id: 'wordtyping',
    name: 'wordtyping',
    summary: 'Space-themed typing game: defend against descending word enemies by typing them correctly, with progressive difficulty and real-time WPM tracking.',
    blurb: 'Space typing game: type the falling words to defend. Live WPM.',
    tags: ['React', 'TypeScript', 'TailwindCSS'],
    code: 'https://github.com/itsdevbuilds/wordtyping',
    live: 'https://wordtyping.vercel.app/',
  },
  {
    id: 'reactris',
    name: 'Reactris',
    summary: 'Classic Tetris rebuilt with React and TypeScript.',
    tags: ['React', 'TypeScript'],
    code: 'https://github.com/itsdevbuilds/Reactris',
    live: 'https://reactris-khaki.vercel.app',
  },
]

export const education = {
  degree: 'B.Tech, Computer Science and Engineering',
  school: 'Jaypee University of Information Technology',
  place: 'Himachal Pradesh, India',
  start: '2018',
  end: '2022',
  gpa: '8.43',
}

export const certifications = [
  { title: 'GATE 2022', detail: 'All India Rank 9198 in Computer Science' },
  { title: 'IGA100 and IGA200', detail: 'Identity Governance and Administration (Saviynt)' },
]
