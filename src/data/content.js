export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const profile = {
  name: 'Raj Shrivas',
  monogram: 'Raj S.',
  initials: 'RS',
  roles: [
    'Full-Stack Developer',
    'Data Analytics Enthusiast',
    'Python & SQL Developer',
    'CSE Undergraduate',
  ],
  kicker: "hi, I'm open to opportunities —",
  location: 'Gwalior, Madhya Pradesh',
  phone: '+91 9340237116',
  email: 'shrivasraj739@gmail.com',
  linkedin: 'https://www.linkedin.com/in/raj-shrivas-473590381',
  tagline:
    'Computer Science undergraduate building full-stack web applications, data analytics workflows, and database-backed systems for practical operational problems.',
  aboutParagraphs: [
    'Computer Science and Engineering undergraduate with internship and project experience in full-stack web development, data analytics, statistical modeling, and database integration. Skilled in Python, SQL, React.js, and REST APIs, focused on solving practical business and operational problems.',
    'During my Web Development Internship at Origin Scale, I built a full-stack MERN application, developed and integrated REST APIs, reduced database query response time by 20–30% across key modules, and resolved 15+ bugs across 30+ Git commits and multiple feature branches.',
    'Across my academic and personal projects, I have worked on interactive geospatial analytics (RAAS), machine learning classification reporting (Placement Prediction Platform), real-time computer vision (Hand Gesture Recognition), and multi-role civic workflow platforms (Civis).',
    'I am currently pursuing my B.Tech in Computer Science and Engineering (3rd Year, expected 2028) at Madhav Institute of Technology and Science (MITS), Gwalior, building on my Diploma in Computer Science and Engineering.',
  ],
  photo: '/images/profile.jpg',
  resumeUrl: '/files/Raj_Shrivas_Resume.pdf',
  youtubeIntroId: '',
  metrics: [
    { label: 'Key Projects', value: '4' },
    { label: 'Faster Queries', value: '20-30%' },
    { label: 'Bugs Resolved', value: '15+' },
    { label: 'Git Commits', value: '30+' },
  ],
  links: [
    { label: 'Email', href: 'mailto:shrivasraj739@gmail.com', icon: 'mail' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/raj-shrivas-473590381',
      icon: 'linkedin',
    },
    { label: 'Phone', href: 'tel:+919340237116', icon: 'phone' },
    { label: 'Gwalior, MP', href: '#contact', icon: 'pin', internal: true },
  ],
};

export const experience = [
  {
    id: 'origin-scale',
    role: 'Web Development Intern',
    company: 'Origin Scale',
    dates: 'July 2025 - April 2026',
    blurb:
      'Delivered core full-stack modules, integrated REST APIs, optimized database query performance, and refined UI components across collaborative Git workflows.',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs', 'Git', 'GitHub'],
    bullets: [
      'Built a full-stack web application using the MERN stack (MongoDB, Express.js, React.js, Node.js), delivering core functional modules.',
      'Developed and integrated REST APIs to connect frontend and backend workflows.',
      'Reduced database query response time by 20-30% across key modules.',
      'Resolved 15+ bugs and refined user interface components based on testing and feedback.',
      'Managed source control on Git and GitHub across 30+ commits and multiple feature branches.',
    ],
  },
];

export const projects = [
  {
    id: 'raas',
    title: 'Road Accident Analytics Dashboard (RAAS)',
    visual: 'raas',
    badge: 'Analytics & GIS',
    stack: ['React.js', 'Flask', 'Python', 'MySQL', 'Leaflet'],
    summary:
      'Interactive analytics dashboard for monitoring accident counts, fatalities, injuries, and geographic hotspots backed by Flask APIs and MySQL.',
    bullets: [
      'Built an interactive dashboard tracking total accidents, fatalities, injuries, and hotspots via Flask APIs backed by MySQL.',
      'Mapped incident locations using Leaflet and OpenStreetMap.',
    ],
    links: [],
  },
  {
    id: 'placement-prediction',
    title: 'Placement Prediction Platform',
    visual: 'placement',
    badge: 'ML & Reporting',
    stack: ['Python', 'Scikit-learn', 'Streamlit', 'SQLite', 'Plotly'],
    summary:
      'Predictive classification workflow built with Scikit-learn to estimate placement outcomes alongside interactive visual reporting in Streamlit.',
    bullets: [
      'Built a predictive classification workflow to estimate placement outcomes with visual reporting in Streamlit.',
    ],
    links: [],
  },
  {
    id: 'hand-gesture',
    title: 'Real-Time Hand Gesture Recognition System',
    visual: 'gesture',
    badge: 'Computer Vision',
    stack: ['Python', 'OpenCV', 'MediaPipe'],
    summary:
      'Real-time computer-vision pipeline that tracks 21 hand landmarks to map gestures to text with stabilization logic to reduce output jitter.',
    bullets: [
      'Processed 21 hand landmarks for real-time gesture-to-text mapping and added output stabilization to reduce jitter.',
    ],
    links: [],
  },
  {
    id: 'civis',
    title: 'Smart Civic Complaint System (Civis)',
    visual: 'civis',
    badge: 'Full-Stack Workflow',
    stack: ['React.js', 'Node.js', 'MongoDB Atlas', 'REST APIs'],
    summary:
      'End-to-end complaint submission and tracking platform connecting citizen, department, and administrator workflows on MongoDB Atlas.',
    bullets: [
      'Built a complaint submission and tracking platform with citizen, department, and administrator workflows backed by MongoDB Atlas.',
    ],
    links: [],
  },
];

export const education = [
  {
    id: 'mits-btech',
    degree: 'B.Tech in Computer Science and Engineering (3rd Year)',
    school: 'Madhav Institute of Technology and Science (MITS), Gwalior',
    period: 'Expected 2028',
    sticker: 'grad-cap',
    detail: 'Undergraduate Program',
  },
  {
    id: 'diploma-cse',
    degree: 'Diploma in Computer Science and Engineering',
    school: 'Dr. Bhim Rao Ambedkar Polytechnic College, Gwalior',
    period: '',
    sticker: 'book',
    detail: 'Technical Diploma',
  },
];

export const skillGroups = [
  {
    category: 'Programming',
    items: ['Python', 'Java', 'C', 'C++', 'JavaScript', 'SQL'],
  },
  {
    category: 'Data Analytics',
    items: [
      'Excel',
      'Power BI',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Plotly',
      'Data Cleaning',
      'Exploratory Data Analysis (EDA)',
    ],
  },
  {
    category: 'Web Development',
    items: ['React.js', 'Node.js', 'Express.js', 'Flask', 'REST APIs'],
  },
  {
    category: 'Databases and Tools',
    items: [
      'MySQL',
      'MongoDB Atlas',
      'SQLite',
      'Git',
      'GitHub',
      'VS Code',
      'Streamlit',
    ],
  },
  {
    category: 'UI/UX Design',
    subgroups: [
      {
        label: 'UI Design',
        items: [
          'Visual Hierarchy',
          'Typography',
          'Color Theory',
          'Layout & Composition',
          'Responsive Design',
          'Design Systems',
        ],
      },
      {
        label: 'UX Design',
        items: [
          'Wireframing',
          'Prototyping',
          'User Research',
          'User Journey Mapping',
          'Usability Principles',
        ],
      },
      {
        label: 'Design Tools',
        items: ['Figma', 'Canva', 'Google Stitch', 'FigJam'],
      },
    ],
  },
];

export const certifications = [
  {
    id: 'tata-forage',
    title: 'Tata Data Analytics Job Simulation',
    issuer: 'Forage',
    date: 'June 2026',
    tag: '#data-analytics',
    summary:
      'Practiced exploratory data analysis (EDA), risk profiling, delinquency modeling, and business data storytelling in a simulated enterprise task.',
    highlights: [
      'Exploratory Data Analysis (EDA)',
      'Risk Profiling',
      'Delinquency Modeling',
      'Business Data Storytelling',
    ],
  },
];

export const contactCopy = {
  kicker: "let's talk",
  heading:
    'Open to Full-Stack Development, Data Analytics, and Software Engineering internships & roles.',
  subtext:
    'Based in Gwalior, Madhya Pradesh — feel free to reach out by email, phone, or LinkedIn.',
};
