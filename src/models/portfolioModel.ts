import {
  Briefcase,
  Code2,
  Database,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Server,
  Smartphone,
  TerminalSquare,
} from 'lucide-react';

export const profile = {
  name: 'Ricky Audrey Valencia',
  role: 'IT Student',
  photo: '/profile-photo-retouched.png',
  headline:
    'I build web and mobile applications with practical experience in frontend interfaces, backend APIs, database workflows, and structured systems that solve real problems.',
  intro:
    'Saya membangun aplikasi dengan fokus pada clean code, user experience, problem solving, dan alur sistem yang mudah dirawat.',
  email: 'rickyaudreyvalen@gmail.com',
  github: 'https://github.com/RickyAudreyValencia',
  githubDisplay: 'github.com/RickyAudreyValencia',
  linkedin: 'https://www.linkedin.com/in/ricky-audrey-valenciaa/',
  linkedinDisplay: 'linkedin.com/in/ricky-audrey-valenciaa',
  resume: '/resume.pdf',
};

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const socials = [
  { label: 'GitHub', href: profile.github, icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
];

export const interests = [
  {
    title: 'Full Stack Web Development',
    description: 'Building complete products from polished interfaces to robust APIs.',
    icon: Code2,
  },
  {
    title: 'Mobile Application Development',
    description: 'Creating cross-platform experiences with practical user flows.',
    icon: Smartphone,
  },
  {
    title: 'Backend Development',
    description: 'Designing API contracts, auth flows, and reliable data access.',
    icon: Server,
  },
  {
    title: 'System Design & Clean Code',
    description: 'Thinking in maintainability, scalability, testing, and clean structure.',
    icon: TerminalSquare,
  },
];

export const techGroups = [
  {
    category: 'Frontend',
    icon: Code2,
    items: ['React', 'JavaScript', 'TypeScript', 'Flutter'],
  },
  {
    category: 'Backend',
    icon: Server,
    items: ['FastAPI', 'Python', 'REST API'],
  },
  {
    category: 'Database',
    icon: Database,
    items: ['Supabase', 'Firebase', 'SQL'],
  },
  {
    category: 'Tools',
    icon: TerminalSquare,
    items: ['Git', 'Docker', 'Linux', 'VS Code', 'Antigravity'],
  },
];

export const projects = [
  {
    name: 'PPSP - SIM SDM SMK BOPKRI 2',
    period: '2026',
    image: '/projects/ppsp-sim-sdm.png',
    description:
      'Sistem Internal Manajemen Sumber Daya Manusia built with React frontend and Laravel REST API to support school HR workflows, journals, evaluation, attendance, and document-related processes.',
    problem:
      'Helps digitize manual HR and validation workflows through CRUD modules, role-based access, pagination, status validation, PDF export, QR validation, and consistent API integration between frontend and backend.',
    tech: ['React', 'JavaScript', 'Laravel', 'PHP', 'REST API', 'Tailwind CSS'],
    type: 'dashboard',
  },
  {
    name: 'Website Profil Padukuhan Mertelu',
    period: 'Jul 2026 - Aug 2026',
    image: '/projects/mertelu-profile.png',
    description:
      'A web-based platform designed to present information, news, activities, and community documentation in a more accessible and organized way.',
    problem:
      'Helps the community access local information through digital media while giving administrators a simple way to manage gallery content, activity showcases, and public updates.',
    tech: ['Supabase', 'JavaScript', 'React'],
    type: 'web',
  },
  {
    name: 'PilihHotel - Mobile Hotel Booking App',
    period: 'May 2026 - Jun 2026',
    image: '/projects/pilihhotel-showcase.png',
    description:
      'A full-stack mobile hotel booking application that enables users to explore hotels, view room and hotel details, find nearby hotels with map integration, make bookings, complete payment flow, generate QR/PDF booking proof, and manage hotel reviews.',
    problem:
      'Turns a complex hotel booking journey into a structured mobile experience with authentication, profile management, location-based search, booking history, and backend integration.',
    tech: ['Flutter', 'Dart', 'Laravel', 'Firebase', 'REST API'],
    type: 'mobile',
  },
  {
    name: 'Atma Library',
    period: 'Sep 2025 - Oct 2025',
    image: '/projects/atma-library.png',
    description:
      'A library management app used to manage book borrowing, member accounts, and administrative operations at a library, known as Perpustakaan.',
    problem:
      'Streamlines book circulation and reduces manual tracking for library staff through a web application built with React for the frontend and Laravel for the backend.',
    tech: ['React', 'JavaScript', 'PHP', 'Laravel'],
    type: 'dashboard',
  },
];

export const experiences = [
  {
    role: 'Student Intern',
    company: 'PT Bali Internasional Teknologi',
    type: 'Apprenticeship',
    period: 'Aug 2026 - Present',
    location: 'Denpasar, Bali, Indonesia',
    tasks: [
      'Developing web application features with reusable frontend components.',
      'Creating REST API endpoints and integrating backend services.',
      'Managing relational database structure and application data flow.',
      'Supporting mobile application development and testing.',
    ],
  },
  {
    role: 'Member',
    company: 'RevoU Coding Camp 2025',
    type: 'Apprenticeship',
    period: 'Oct 2025 - Nov 2025',
    location: 'Remote',
    tasks: [
      'Practiced frontend development fundamentals through guided projects.',
      'Built structured layouts with HTML, CSS, and JavaScript.',
    ],
  },
  {
    role: 'Member',
    company: 'Kelompok Studi Pemrograman - Machine Learning',
    type: 'Student Organization',
    period: 'Feb 2025 - Jul 2026',
    location: 'Sleman, Yogyakarta',
    tasks: [
      'Learned fundamental Machine Learning concepts through study group activities.',
      'Explored data processing, model training basics, and collaborative technical discussions.',
    ],
  },
  {
    role: 'Member',
    company: 'Kelompok Studi Pemrograman - C Programming',
    type: 'Student Organization',
    period: 'Aug 2023 - Jul 2024',
    location: 'Sleman, Yogyakarta',
    tasks: [
      'Strengthened algorithmic problem solving with C programming.',
      'Collaborated with peers in programming study sessions.',
    ],
  },
];

export const education = [
  {
    school: 'Universitas Atma Jaya Yogyakarta',
    major: 'Information Technology',
    period: 'Sep 2023 - Present',
    icon: GraduationCap,
  },
  {
    school: 'SMAN 4 Kendari',
    major: 'Senior High School',
    period: 'Jul 2020 - Jul 2023',
    icon: Briefcase,
  },
];

export const repositories = [
  {
    name: 'sim-sdm',
    description: 'School HR management system with journals, self evaluation, attendance, documents, role access, QR validation, and API integration.',
    language: 'JavaScript',
  },
  {
    name: 'pilihhotel-mobile',
    description: 'Mobile hotel booking app with booking flow, user profile, and backend integration.',
    language: 'Dart',
  },
  {
    name: 'mertelu-profile',
    description: 'Community profile website with information pages, gallery, activity showcase, and admin content management.',
    language: 'JavaScript',
  },
  {
    name: 'atma-library',
    description: 'Library management app for borrowing records, member accounts, and administrative operations.',
    language: 'JavaScript',
  },
];
