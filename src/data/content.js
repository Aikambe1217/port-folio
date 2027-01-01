export const profile = {
  name: 'Aikambe Fidelis Kishe',
  email: 'aikambekishe17@gmail.com',
  phone: '+255694652929',
  github: 'https://github.com/Aikambe1217',
  linkedin: 'https://www.linkedin.com/in/aikambe-kishe-4098b3228/',
  photo: './images/me.jpeg',
  cv: './Aikambe_Fidelis_Kishe_CV.pdf',
  // Formspree endpoint carried over from your previous site. '' turns sending off.
  formEndpoint: 'https://formspree.io/f/xrbylbbd',
};

export const navItems = [
  ['home', 'Home'],
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
];

export const about = {
  lead: 'Before I think about code, I want to know how the work actually gets done.',
  paragraphs: [
    'I studied for a Bachelor of Science in Business Information Technology at the University of Dar es Salaam. The degree sits between two worlds, how organisations run and how information systems are built, and that middle ground is where I am most interested.',
    'When I look at a problem, I like to start with questions. Who is involved? What information do they need? Where does the process slow down? Once that is clear, choosing a database or designing a screen becomes much easier.',
    'I have practised this through academic, personal and workplace projects, including ICT placements at the Tanzania Revenue Authority in Arusha.',
    'I am still learning, and I enjoy it. Right now I am growing in business, systems and data analysis, and in frontend development with tools such as React and Angular.',
  ],
};

export const experiences = [
  {
    organisation: 'Zalongwa Technologies',
    role: 'Software Developer',
    period: 'April 2026 – July 2026',
    department: 'Software Maintenance and Development',
    highlights: [
      'Worked primarily on maintaining and improving existing software solutions.',
      'Participated in integrating applications with payment gateways (SPGs).',
      'Tested payment processing workflows to ensure transactions were processed correctly.',
      'Worked on system integration activities to ensure reliable communication between different applications.',
      'Assisted in identifying and resolving issues affecting application functionality and payment processing.',
    ],
  },
  {
    organisation: 'Tanzania Revenue Authority (TRA)',
    office: 'Arusha Regional Office',
    role: 'ICT Trainee / ICT Placement',
    periods: ['July 2024 – November 2024', 'July 2025 – November 2025'],
    type: 'ICT Internship',
    highlights: [
      'Provided IT support and assisted staff in troubleshooting technical issues affecting daily operations.',
      'Participated in systems analysis and identifying technical challenges within existing information systems.',
      'Assisted users with information systems and other ICT-related challenges.',
      'Participated in database management and information systems activities.',
      'Contributed to the development of a Queue Management System aimed at improving customer service organization and management.',
      'Worked with staff to understand operational challenges and support practical technology-based solutions.',
      'Gained practical exposure to how information systems support business processes and organizational operations.',
    ],
  },
];

// For each project: add image ('./images/name.jpg'), github and demo links when you have them.
export const projects = [
  {
    slug: 'smart-attendance',
    title: 'Smart Attendance System',
    summary: 'QR-code attendance management designed for smart learning environments.',
    problem:
      'Classroom attendance needs to be recorded in a way that confirms who was there and keeps records current.',
    contribution: '',
    technologies: ['Flutter', 'Dart', 'Next.js', 'Database technologies'],
    features: [
      'Dynamic QR-code attendance',
      'Location validation',
      'Real-time synchronisation',
      'Attendance management',
      'Analytics',
    ],
    flow: ['Dynamic QR code', 'Location validation', 'Real-time sync', 'Analytics'],
    image: './images/smart-attendance.svg',
    github: '',
    demo: '',
  },
  {
    slug: 'tra-queue',
    title: 'TRA Queue Management System',
    summary:
      'A system to improve how customer service and queues are organised at the Tanzania Revenue Authority.',
    problem:
      'Customer service works better when queues are organised and the flow of people is managed.',
    contribution:
      'I contributed to this system during my ICT placement at the TRA Arusha Regional Office.',
    contributionNote: 'Add the specific parts you worked on.',
    technologies: ['Anguar', 'FastApi', 'TailWind css'],
    features: [
      'Queue management',
      'Customer service organisation',
      'Information systems',
      'Operational efficiency',
    ],
    flow: ['Queue management', 'Organised service', 'Operational efficiency'],
    image: './images/tra-queue.svg',
    github: '',
    demo: '',
  },
  {
    slug: 'exam-materials',
    title: 'Examination Materials Management System',
    summary:
      'An information management system supporting the handling of university examination materials.',
    problem:
      'University examination materials need to be recorded and managed in an orderly, reliable way.',
    contribution: '',
    technologies: ['PostgreSQL', 'JavaScript', 'Python', 'Django'],
    features: [
      'Database management',
      'Information processing',
      'System functionality for managing materials',
    ],
    flow: ['Exam materials', 'Information processing', 'PostgreSQL database'],
    image: './images/exam-materials.svg',
    github: '',
    demo: '',
  },
  {
    slug: 'flora-fauna',
    title: 'Flora and Fauna Tourism Platform',
    summary:
      'A tourism management platform that supports the day-to-day operations of a tourism business.',
    problem:
      'A tourism business has to keep tours, bookings and administration organised together.',
    contribution: 'Full stack developer',
    technologies: ['React FrameWork', 'Express', 'TailWind css'],
    features: [
      'Tour management',
      'Booking workflows',
      'Database management',
      'Administrative dashboards',
      'Business operations',
    ],
    flow: ['Tours', 'Bookings', 'Admin dashboard'],
    image: './images/flora-fauna.svg',
    github: 'private',
    demo: 'https://flora-fauna-psi.vercel.app/',
  },
  {
    slug: 'kikoba',
    title: 'Kikoba Web Application',
    summary:
      'An accounting web app for savings groups (vikoba), covering contributions, loans and investments.',
    problem:
      'Savings groups need a transparent record of what members contribute, what is lent and what is invested.',
    contribution: '',
    technologies: ['Angualar', 'FastApi'],
    features: ['Tracking member contributions', 'Managing loans', 'Monitoring investments'],
    flow: ['Contributions', 'Loans', 'Investments'],
    image: './images/kikoba.svg',
    github: '',
    demo: 'https://maonoyetu.com',
  },
];

export const skillGroups = [
  {
    title: 'Business and systems',
    icon: 'workflow',
    note: 'Understanding the problem before choosing the solution.',
    items: [
      'Business process understanding',
      'Systems analysis',
      'Requirements analysis',
      'Information systems',
      'Problem solving',
    ],
  },
  {
    title: 'Data and databases',
    icon: 'database',
    note: 'Storing, organising and querying information.',
    items: ['Database management', 'SQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'Data management'],
  },
  {
    title: 'Frontend development',
    icon: 'layout',
    note: 'Building the parts people see and use.',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Angular'],
  },
  {
    title: 'Backend and programming',
    icon: 'code',
    note: 'Logic, services and general programming.',
    items: ['Python', 'Java', 'JavaScript', 'PHP', 'C', 'Dart', 'Node.js', 'FastAPI', 'Django'],
  },
  {
    title: 'Tools',
    icon: 'wrench',
    note: 'What I work with.',
    items: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Trello'],
  },
];

export const interests = [
  { icon: 'plane', title: 'Aviation', text: 'Airplanes and flight.' },
  { icon: 'map', title: 'Travelling', text: 'Seeing new places.' },
  { icon: 'leaf', title: 'Nature', text: 'Time outdoors.' },
  { icon: 'ball', title: 'Football', text: 'The game itself.' },
  { icon: 'compass', title: 'New technology', text: 'Trying out what is new.' },
];
