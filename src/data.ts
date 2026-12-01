// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update
//  the site — no other code changes needed.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Kavya Parmar',
  role: 'Software Engineer',
  tagline: 'I build backend, cloud and data-driven systems.',
  intro:
    'B.Tech Information and Communication Technology student at Dhirubhai Ambani University (formerly DA-IICT). I like turning messy problems into reliable software — from cloud migrations and APIs to quantitative finance models and analytics dashboards.',
  location: 'Vadodara, India',
  email: 'kavyaparmar203@gmail.com',
  phone: '+91 8828478266',
  photo: '/kavya.jpg',
  resume: '/Kavya_Parmar_Resume.pdf',
  links: {
    github: 'https://github.com/KavyaParmar9',
    linkedin: 'https://www.linkedin.com/in/kavya-parmar-7640202a8/',
    leetcode: 'https://leetcode.com/u/Kavyaparmar9/',
    codechef: 'https://www.codechef.com/users/portablearrow9',
    codeforces: 'https://codeforces.com/profile/kavyaparmar203',
  },
}

export const about = [
  'I’m a B.Tech ICT student with hands-on experience building software applications, backend services, cloud-based solutions and data-driven projects. I work mostly in Python, C++ and SQL, with exposure to AI/ML, quantitative analysis, full-stack development and cloud computing.',
  'Outside coursework I’ve solved 450+ algorithmic problems across LeetCode, CodeChef and Codeforces, and I enjoy learning new technologies quickly to adapt to whatever a problem needs. Away from the keyboard you’ll usually find me with a camera, photographing birds.',
]

export const highlights = [
  { value: '5', label: 'Projects shipped' },
  { value: '450+', label: 'DSA problems solved' },
  { value: '2', label: 'Internships' },
]

export type Category = 'Cloud & Backend' | 'AI' | 'Quant Finance' | 'Frontend' | 'Mobile'

export type Project = {
  title: string
  subtitle: string
  categories: Category[]
  tech: string[]
  points: string[]
  metric?: string
  github: string
  demo?: string
  image?: string
  cover: { from: string; to: string; icon: 'cloud' | 'map' | 'chart' | 'leaf' | 'nav' }
}

export const projects: Project[] = [
  {
    title: 'Mini HealthSuite',
    subtitle: 'AWS Migration & Cloud Transformation',
    categories: ['Cloud & Backend'],
    tech: ['Python', 'FastAPI', 'AWS', 'Docker', 'PostgreSQL', 'MQTT'],
    points: [
      'Built a healthcare monitoring service that processes and validates vital-sign data, flags abnormal readings and keeps structured records for analysis.',
      'Designed and deployed a cloud architecture on AWS (EC2, RDS, IoT Core, SQS) with Docker and PostgreSQL for better scalability and data management.',
      'Ran 24 load-test runs and built a results dashboard to compare performance across migration stages.',
    ],
    metric: '24 load-test runs',
    github: 'https://github.com/KavyaParmar9/IT457_Project_AWS_Migration',
    cover: { from: '#2e0b15', to: '#a83e58', icon: 'cloud' },
  },
  {
    title: 'VOYAGR',
    subtitle: 'AI-Powered Travel Itinerary Planner',
    categories: ['AI', 'Cloud & Backend'],
    tech: ['Python', 'FastAPI', 'SQLAlchemy'],
    points: [
      'Designed an AI-powered travel planner that generates personalised itineraries from user requirements.',
      'Developed backend workflows and data models to manage users, trips and activities efficiently.',
      'Implemented authentication and request validation for reliable, consistent interactions.',
    ],
    github: 'https://github.com/KavyaParmar9/VOYAGR',
    cover: { from: '#06281f', to: '#3f8f6f', icon: 'map' },
  },
  {
    title: 'Portfolio Optimisation & Risk Analysis',
    subtitle: 'NSE PSU Banks — Quantitative Finance',
    categories: ['Quant Finance'],
    tech: ['Python', 'Pandas', 'NumPy', 'SciPy', 'Statsmodels', 'PyPortfolioOpt', 'yfinance'],
    points: [
      'Built optimised investment portfolios using minimum-variance and efficient-frontier techniques.',
      'Analysed portfolio risk and returns with Value at Risk, Expected Shortfall, EWMA volatility and statistical models.',
      'Published the findings as an interactive web report covering all 12 NIFTY PSU Bank constituents (2020–2025), including stress tests and factor exposures.',
    ],
    metric: '12 banks · 6 years',
    github: 'https://github.com/KavyaParmar9/NSE_PSU_Banks_Analysis',
    demo: 'https://nsepsubanksanalysis-website.vercel.app/',
    image: '/projects/nse-psu-ledger-v2.jpg',
    cover: { from: '#312e81', to: '#7c3aed', icon: 'chart' },
  },
  {
    title: 'CarbonIQ',
    subtitle: 'Industrial Carbon Analytics Platform',
    categories: ['Frontend'],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Framer Motion'],
    points: [
      'Developed a sustainability analytics platform to analyse industrial carbon emissions through interactive dashboards and visualisations.',
      'Implemented carbon-emission calculators and CBAM research modules that turn complex sustainability data into clear insights.',
      'Built reusable, interactive components to support data-driven decision-making.',
    ],
    github: 'https://github.com/KavyaParmar9/Carbon_IQ_v2',
    demo: 'https://carbon-iq-v2.vercel.app/',
    image: '/projects/carboniq.jpg',
    cover: { from: '#166534', to: '#22c55e', icon: 'leaf' },
  },
  {
    title: 'DR-SLAM App (SmartNav)',
    subtitle: 'Indoor Navigation in GPS-Denied Environments',
    categories: ['Mobile'],
    tech: ['Kotlin', 'Android', 'ARCore'],
    points: [
      'Developed an indoor navigation app comparing Pedestrian Dead Reckoning with visual-inertial SLAM where GPS isn’t available.',
      'Analysed localisation accuracy and drift using sensor data, trajectory visualisation and ORB feature tracking.',
    ],
    github: 'https://github.com/KavyaParmar9/DR-SLAM-APP/tree/FinalApp',
    cover: { from: '#151518', to: '#bb8c3e', icon: 'nav' },
  },
]

export const experience = [
  {
    role: 'Cybersecurity Intern',
    org: 'Smarted',
    place: 'Online',
    period: 'Jul 2025 – Aug 2025',
    points: [
      'Completed a structured cybersecurity training program covering network security, system vulnerabilities, threat analysis and common cyber attacks.',
      'Studied security fundamentals including access control, encryption, operating-system security and secure system configuration.',
    ],
  },
  {
    role: 'Technical and Social Outreach Intern',
    org: 'Shree Krishnam Foundation',
    place: 'Vadodara, Gujarat',
    period: 'Dec 2024 – Jan 2025',
    points: [
      'Organised computer-literacy sessions and awareness programs with volunteers and community members.',
      'Conducted interviews on water scarcity, women’s rights and livelihood opportunities, and turned observations into structured reports.',
      'Engaged with local stakeholders during field visits to understand challenges in education, healthcare and sanitation.',
    ],
  },
]

export const education = [
  {
    school: 'Dhirubhai Ambani University',
    detail: 'B.Tech, Information and Communication Technology',
    place: 'Formerly DA-IICT · Gandhinagar, Gujarat',
    period: '2023 – 2027 (expected)',
  },
  { school: 'Gujarat Public School (CBSE)', detail: 'Class XII', place: 'Vadodara', period: '2023' },
  { school: 'Bright Day School (CBSE)', detail: 'Class X', place: 'Vadodara', period: '2021' },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'C++', 'C', 'JavaScript', 'TypeScript', 'SQL', 'Kotlin'] },
  { group: 'Backend & APIs', items: ['FastAPI', 'SQLAlchemy', 'REST APIs', 'MQTT'] },
  { group: 'Cloud & DevOps', items: ['AWS EC2', 'RDS', 'IoT Core', 'SQS', 'IAM', 'Docker', 'Docker Compose', 'Linux'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL'] },
  { group: 'Frontend', items: ['React', 'HTML', 'CSS', 'Tailwind CSS', 'Recharts', 'Framer Motion'] },
  { group: 'AI / ML & Data', items: ['NumPy', 'Pandas', 'Scikit-learn', 'SciPy', 'Statsmodels', 'Matplotlib'] },
  { group: 'Quant Finance', items: ['Portfolio Optimisation', 'VaR', 'Expected Shortfall', 'EWMA Volatility', 'PyPortfolioOpt', 'yfinance', 'arch'] },
  { group: 'IoT & Embedded', items: ['Pedestrian Dead Reckoning', 'Arduino', 'Sensor Integration', 'Mosquitto'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'MATLAB'] },
  { group: 'CS Fundamentals', items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'Software Engineering'] },
]

export const codingProfiles = [
  { site: 'LeetCode', stat: '1534', note: 'LeetCode · max contest rating', url: profile.links.leetcode, color: 'var(--brand-600)' },
  { site: 'CodeChef', stat: '1491', note: 'CodeChef · 2★', url: profile.links.codechef, color: '#bb8c3e' },
  { site: 'Codeforces', stat: '1218', note: 'Codeforces · max rating', url: profile.links.codeforces, color: '#3f8f6f' },
  { site: 'Problems', stat: '450+', note: 'Problems solved', url: profile.links.leetcode, color: 'var(--ink-500)' },
]

export const leadership = [
  {
    role: 'Core Member',
    org: 'Photography and Movie Making Club (PMMC)',
    period: 'Aug 2024 – Present',
    points: [
      'Led hands-on editing sessions and guided photowalks, helping members build creative and technical skills.',
      'Contributed to event planning, content management and community-building initiatives.',
    ],
  },
  {
    role: 'Event Coordinator',
    org: 'Synapse 2024 & Synapse 2025',
    period: 'Feb 2024 – Feb 2025',
    points: [
      'Coordinated Conceive (a photography concept event) and Synapse Got Latent (a campus talent showcase) at DA-IICT’s annual techfest.',
      'Worked with teams to organise activities and deliver campus-wide events.',
    ],
  },
]

// Photo captions — change these if any identification is off.
export const gallery = [
  { src: '/gallery/photo-1', caption: 'Black Drongo on silk-cotton blossoms', w: 3, h: 2 },
  { src: '/gallery/photo-2', caption: 'Green Bee-eater', w: 3, h: 2 },
  { src: '/gallery/photo-3', caption: 'Indian Peafowl', w: 3, h: 4 },
  { src: '/gallery/photo-6', caption: 'Spotted Owlets in a tree hollow', w: 3, h: 2 },
  { src: '/gallery/photo-4', caption: 'White-browed Wagtail', w: 3, h: 2 },
  { src: '/gallery/photo-5', caption: 'Pink shower blossoms', w: 3, h: 4 },
  { src: '/gallery/photo-7', caption: 'Spotted Owlet', w: 1, h: 1 },
  { src: '/gallery/photo-8', caption: 'Eurasian Collared Dove', w: 3, h: 2 },
  { src: '/gallery/photo-9', caption: 'Scaly-breasted Munia', w: 1, h: 1 },
]
