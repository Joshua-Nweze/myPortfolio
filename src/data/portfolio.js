import pc25 from '@/assets/images/projects/pc-25.jpg'
import cecyhealth from '@/assets/images/projects/cecyhealth.jpg'
import cecyfoundation from '@/assets/images/thumbs/cecyfoundation.jpg'
import tsg from '@/assets/images/projects/tsg.jpg'
import klaut from '@/assets/images/projects/klaut.jpg'

const NBSP = ' '

export const profile = {
  name: 'Joshua Nweze',
  title: 'Full-stack Developer',
  tagline: 'I build robust, scalable, pixel-perfect web applications.',
  availability: 'Open to full-stack roles',
  email: 'joshuanweze270@gmail.com',
  resume:
    import.meta.env.VUE_APP_RESUME_LINK ||
    'https://drive.google.com/file/d/1w_y93L6giWmYA6ssKX-X8xWM-hdc_baJ/view?usp=sharing',
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Joshua-Nweze', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/joshuanweze', icon: 'linkedin' },
  { label: 'X (Twitter)', href: 'https://twitter.com/TheJosh_N', icon: 'x' },
  { label: 'Email', href: 'mailto:joshuanweze270@gmail.com', icon: 'mail' },
]

// Sections shown in the left-hand nav, in page order.
export const navSections = [
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certs', label: 'Certifications' },
]

export const stack = [
  { group: 'Frontend', items: ['JavaScript', 'TypeScript', 'Vue', 'Nuxt', 'React', 'Next.js', 'Pinia', 'Redux', 'TanStack Query', 'SSR & SEO'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'Fastify'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'Supabase', 'Firebase', 'Firestore', 'Prisma', 'Knex'] },
  { group: 'UI', items: ['Tailwind CSS', 'Shadcn UI', 'SCSS', 'Bootstrap'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'GitLab', 'Postman', 'CI/CD', 'Vercel', 'Render', 'Netlify'] },
]

export const now = {
  heading: 'Currently building',
  text: 'A healthcare platform at Hi Medicare on Nuxt, Supabase and PostgreSQL, with automated CI/CD to Vercel and Render.',
}

export const jobs = [
  {
    date: `Nov${NBSP}2024 — Present`,
    title: 'Full-stack Developer · Hi Medicare',
    points: [
      'Architect and scale the front and back end of a healthcare platform with Nuxt, Supabase and PostgreSQL.',
      'Design database schemas and serverless workflows for secure, real-time sync of patient and clinical data.',
      'Manage end-to-end cloud deployment and hosting configurations on platforms like Vercel and Render, leveraging automated CI/CD workflows to ensure high platform availability.',
    ],
    tech: ['Nuxt', 'Vue', 'Supabase', 'PostgreSQL', 'Vercel', 'Render', 'CI/CD'],
  },
  {
    date: `Nov${NBSP}2024 — May${NBSP}2025`,
    title: 'Frontend Developer · Chigisoft',
    // sub: 'Contract',
    points: [
      'Delivered responsive, scalable front-end apps with cross-functional teams.',
      'Turned high-fidelity Figma designs into pixel-perfect UI components.',
    ],
    tech: ['Vue', 'Nuxt', 'Tailwind CSS', 'Figma'],
  },
  {
    date: `Mar — Apr${NBSP}2024`,
    title: 'Full-stack Developer · TCMP',
    // sub: 'Short-term contract',
    points: [
      'One of a five-person engineering team on the Total Care Management Platform.',
      'Rebuilt the website and admin dashboard to improve features, scalability and UX.',
      'Implemented and optimised key features for performance.',
    ],
    tech: ['Vue', 'Node.js', 'Express', 'Knex', 'Supabase', 'PostgreSQL'],
  },
  {
    date: `Jan — Dec${NBSP}2023`,
    title: 'Intern Full-stack Developer · Mexygabriel',
    // sub: 'Intern Frontend Developer',
    points: [
      'Built responsive interfaces and server-side logic for web applications, moving from front end to full-stack in August.',
    ],
    tech: ['Vue', 'Node.js', 'Express'],
  },
  // {
  //   date: `Jul — Dec${NBSP}2021`,
  //   title: 'Intern Junior Frontend Developer · Chibex Technologies',
  //   points: ['Wrote HTML, CSS, JavaScript and framework code across client projects.'],
  //   tech: ['HTML', 'CSS', 'JavaScript'],
  // },
]

export const projects = [
  {
    title: 'Klaut',
    link: 'https://klaut.co/',
    image: klaut,
    about: 'Promote your social media and enjoy airtime, data, cable TV, electricity bills, and other digital services — all in one app.',
    tech: ['Next', 'Tailwind CSS', 'Tanstack Query'],
  },
  {
    title: 'Power Conference 2025',
    link: 'https://powerconference.thesaintsgathering.org/',
    image: pc25,
    about: 'Conference site where attendees register online and instantly get a personalised digital flier with their own photo, generated automatically.',
    tech: ['Nuxt', 'Tailwind CSS', 'Node.js', 'Express', 'Firestore', 'Sharp'],
  },
  {
    title: 'CecyHealth',
    link: 'https://cecyhealth.com/',
    image: cecyhealth,
    about: 'Website for a healthcare organisation bringing quality, affordable care to communities across Africa.',
    tech: ['Vue', 'Tailwind CSS', 'Node.js', 'Express'],
  },
  {
    title: 'The Saints Gathering Church',
    link: 'https://thesaintsgathering.org/',
    image: tsg,
    about: 'Church website with downloadable sermons and devotionals, plus a separate admin panel to manage content.',
    tech: ['Vue', 'Tailwind CSS', 'Firebase', 'Firestore'],
  },
]

export const caseStudy = {
  label: 'Case study · 2025',
  title: 'Power Conference: registration that makes your own flier',
  intro:
    "The Saints Gathering wanted attendees of its annual conference to register online and leave with something worth sharing. I built a site where every registration produces a personalised digital flier with the attendee's own photo, generated on the server.",
  steps: [
    { name: 'Register.', text: 'A form checks details and the photo upload in the browser.' },
    { name: 'Store.', text: 'The details collected are stored in the database.' },
    { name: 'Compose.', text: 'Sharp crops the photo and layers it onto the flier template.' },
    { name: 'Share.', text: 'The attendee downloads a flier with their own face on it.' },
  ],
}

export const certifications = [
  {
    date: `Apr${NBSP}2023`,
    title: 'Legacy JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    link: 'https://www.freecodecamp.org/certification/fcc7faa729c-9b86-461e-898b-8fb37ea7993c/javascript-algorithms-and-data-structures',
  },
]

export const archive = [
  { year: 2026, title: '12 Degree Stores Point of Sale System', tech: ['Nuxt', 'Supabase'] },
  { year: 2026, title: 'Klaut', tech: ['Next', 'Tailwind', 'Tanstack'], link: 'https://klaut.co/' },
  { year: 2025, title: 'Power Conference 2025', tech: ['Nuxt', 'Tailwind', 'Node', 'Express', 'Firebase', 'Firestore', 'Sharp'], link: 'https://powerconference.thesaintsgathering.org/' },
  { year: 2025, title: 'Cecy Foundation', tech: ['Nuxt', 'Tailwind'], link: 'https://ceciliaoyebolafoundation.com/' },
  { year: 2024, title: 'CecyHealth', tech: ['Vue', 'Tailwind', 'Node', 'Express'], link: 'https://cecyhealth.com/' },
  { year: 2024, title: 'TCMP', tech: ['Vue', 'Tailwind', 'Node', 'Express', 'Knex', 'PostgreSQL'] },
  { year: 2024, title: 'The Saints Gathering Church', tech: ['Vue', 'Tailwind', 'Firebase', 'Firestore'], link: 'https://thesaintsgathering.org/' },
  { year: 2024, title: 'The Saints Gathering Church admin panel', tech: ['Vue', 'Tailwind', 'Firebase', 'Firestore'] },
  { year: 2023, title: 'Projects dashboard', tech: ['Vue', 'Bootstrap', 'Node', 'Express', 'MongoDB'] },
  { year: 2023, title: 'Dictionary web app', tech: ['Nuxt', 'Tailwind'] },
  { year: 2023, title: 'Galaxies Online Store', tech: ['Vue', 'Bootstrap'] },
  { year: 2022, title: 'My weather forecast', tech: ['HTML', 'CSS', 'JavaScript', 'OpenWeather API', 'Bootstrap'] },
]
