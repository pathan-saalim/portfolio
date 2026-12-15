import heroPortrait from '../assets/hero-portrait.jpg'
import standingPortrait from '../assets/portrait-standing.jpg'

export const profile = {
  fullName: 'Pathan Saalem Ibrahim',
  displayName: 'Saalem Pathan',
  firstName: 'Saalem',
  lastName: 'Pathan',
  initials: 'SP',
  role: 'Python Full Stack Developer',
  tagline: 'BCA Graduate · 2026',
  email: 'saalimpathan22@gmail.com',
  phone: '9763504539',
  phoneIntl: '+919763504539',
  whatsapp: '919763504539',
  location: 'Ahmedpur, Latur, Maharashtra',
  linkedin: 'https://www.linkedin.com/in/saalem-pathan-186542420/',
  linkedinLabel: 'linkedin.com/in/saalem-pathan',
  resume: '/resume.pdf',
  photo: heroPortrait,
  available: 'Open to entry-level roles',
  objective:
    'Motivated and enthusiastic BCA graduate with hands-on knowledge of Python Full Stack Development, looking for an entry-level opportunity in the IT industry where I can apply my programming and web development skills to real-world projects — and keep learning fast.',
  objectiveSecondary:
    'I enjoy turning ideas into working products: clean Flask backends, well-structured MySQL data, and interfaces that feel good to use. I learn quickly, ask good questions, and care about shipping things that actually work.',
  languages: ['English', 'Hindi'],
  strengths: ['Quick Learner', 'Problem Solving', 'Willingness to Learn', 'Teamwork', 'Adaptability'],
}

/**
 * Photos for the "Life, beyond the code." strip.
 * Images live in src/assets, so Vite fingerprints them and the browser
 * can never serve a stale / broken copy. Add another entry for more photos.
 */
export const photos = [
  {
    src: standingPortrait,
    alt: 'Saalem Pathan standing in a black shirt and light trousers',
    caption: 'Saalem Pathan',
  },
]

export const stats = [
  { value: '7.75', label: 'BCA CGPA', hint: 'Sanjeevanee Mahavidyalaya' },
  { value: '2026', label: 'Graduating Batch', hint: 'Bachelor of Computer Applications' },
  { value: '1', label: 'Full Stack Project', hint: 'LearnHub · Flask + MySQL' },
  { value: '5+', label: 'Technologies', hint: 'Python, Flask, MySQL, HTML, CSS, JS' },
]

export const skillGroups = [
  {
    key: 'backend',
    title: 'Backend',
    icon: 'server',
    accent: 'violet',
    blurb: 'Server-side logic, routing and request handling.',
    skills: [
      { name: 'Python', level: 'Core' },
      { name: 'Flask', level: 'Core' },
      { name: 'CRUD Operations', level: 'Working' },
    ],
  },
  {
    key: 'database',
    title: 'Database',
    icon: 'database',
    accent: 'cyan',
    blurb: 'Schema design, queries and data management.',
    skills: [
      { name: 'MySQL', level: 'Core' },
      { name: 'Database Management', level: 'Working' },
      { name: 'Joins & Queries', level: 'Working' },
    ],
  },
  {
    key: 'frontend',
    title: 'Frontend',
    icon: 'layout',
    accent: 'pink',
    blurb: 'Responsive layouts and interactive interfaces.',
    skills: [
      { name: 'HTML5', level: 'Working' },
      { name: 'CSS3', level: 'Working' },
      { name: 'JavaScript', level: 'Working' },
    ],
  },
  {
    key: 'toolkit',
    title: 'Toolkit & Practices',
    icon: 'wand',
    accent: 'amber',
    blurb: 'How the work actually gets built and shipped.',
    skills: [
      { name: 'Full Stack Development', level: 'Working' },
      { name: 'Web Development', level: 'Working' },
      { name: 'Problem Solving', level: 'Core' },
    ],
  },
]

export const marqueeSkills = [
  'Python',
  'Flask',
  'MySQL',
  'HTML5',
  'CSS3',
  'JavaScript',
  'REST Routes',
  'CRUD',
  'Jinja Templates',
  'Database Design',
  'Responsive UI',
  'Full Stack',
]

export const project = {
  name: 'LearnHub',
  subtitle: 'Online Learning Platform',
  year: '2026',
  role: 'Full Stack Developer',
  type: 'Personal Project',
  stack: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
  summary:
    'A web-based learning platform that gives students and admins a structured place to manage learning content — built end to end with a Flask backend and a MySQL database.',
  highlights: [
    'Developed a web-based learning platform with a structured interface for managing learning content.',
    'Implemented Flask-based backend functionality with MySQL database integration.',
    'Added user / student management with full CRUD operations.',
    'Designed an interactive dashboard with a user-friendly and visually appealing interface.',
  ],
  flow: ['Browse content', 'Manage students', 'CRUD records', 'Dashboard'],
}

export const education = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Sanjeevanee Mahavidyalaya, Chapoli',
    year: '2026',
    score: 'CGPA 7.75',
    accent: 'violet',
    detail:
      'Core computer science foundation — programming, databases, and application development — backed by a full stack development certification.',
  },
  {
    degree: 'Higher Secondary Certificate (12th)',
    school: 'Maharashtra State Board',
    year: 'Completed',
    score: '69.85%',
    accent: 'cyan',
    detail: 'Science stream foundations with an early interest in computers and technology.',
  },
  {
    degree: 'Secondary School Certificate (10th)',
    school: 'Maharashtra State Board',
    year: 'Completed',
    score: '73.82%',
    accent: 'pink',
    detail: 'Strong academic start and the first steps into programming.',
  },
]

export const certification = {
  title: 'Python Full Stack Development Course',
  detail:
    'Training in Python programming, web development, Flask, databases, and frontend technologies.',
  highlights: ['Python programming', 'Flask web development', 'MySQL databases', 'HTML · CSS · JavaScript'],
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]
