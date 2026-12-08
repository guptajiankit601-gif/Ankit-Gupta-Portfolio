/**
 * Central portfolio data store for Ankit Gupta.
 * All links, emails, project details, and screenshots are verified against user info and public GitHub/Vercel profiles.
 */

export const portfolioData = {
  personalInfo: {
    monogram: 'AG',
    firstName: 'ANKIT',
    lastName: 'GUPTA',
    fullName: 'Ankit Gupta',
    greeting: "Hello! I'm",
    rolePrefix: 'A',
    roleTitle: 'B.Tech CSE-AIML Student and Developer',
    primaryRole: 'CSE-AIML',
    secondaryRole: 'DEVELOPER',
    interests: [
      'Software Development',
      'Artificial Intelligence',
      'Machine Learning',
      'Problem Solving',
    ],
    college: 'Oriental Institute of Science and Technology, Bhopal',
    degree: 'B.Tech CSE-AIML',
    graduationYear: '2028',
    location: 'Bhopal, India',
    email: 'guptajiankit601@gmail.com',
    resumeUrl: null, // Place resume.pdf in public/resume.pdf and set to '/resume.pdf' when ready
    profilePhotoUrl: null, // Place profile-photo.png in public/images/ and set to '/images/profile-photo.png' when ready
  },

  navLinks: [
    { label: 'ABOUT', href: '#about' },
    { label: 'WORK', href: '#work' },
    { label: 'CONTACT', href: '#contact' },
  ],

  about: {
    badge: '01 // PROFILE',
    statusLabel: 'B.TECH CSE-AIML • CLASS OF 2028',
    heading: 'ABOUT ME',
    lines: [
      'B.Tech Computer Science & Engineering (AI & ML) student at Oriental Institute of Science and Technology, Bhopal, graduating in 2028.',
      'Passionate about software development, artificial intelligence, machine learning, and structured problem solving.',
      'Building a strong programming foundation with C++, Python, JavaScript, and Data Structures and Algorithms.',
      'Crafting responsive user interfaces with HTML, CSS, and React fundamentals.',
      'Applying software engineering concepts to deployed AI-driven web applications including Farmer Diary and CareerUp.',
      'Committed to clean code, Git & GitHub version control, and continuous learning in software engineering and AI/ML.',
    ],
    footerLeft: 'SYS.INIT // PORTFOLIO',
    footerRight: 'BHOPAL, INDIA // B.TECH CSE-AIML (2028)',
  },

  whatIDo: {
    titleLines: ['WHAT', 'I', 'DO'],
    cards: [
      {
        id: 'core-cs',
        title: 'PROGRAMMING & CORE CS',
        subtitle: 'Problem solving with C++, Python & algorithmic thinking',
        description:
          'Building foundational programs and strengthening problem-solving efficiency through Data Structures and Algorithms in C++ and Python.',
        tags: [
          'C++',
          'Python',
          'Data Structures and Algorithms',
          'Problem Solving',
          'Git and GitHub',
        ],
      },
      {
        id: 'web-dev',
        title: 'FRONTEND WEB DEVELOPMENT',
        subtitle: 'Responsive interfaces & component fundamentals',
        description:
          'Creating web interfaces using HTML, CSS, JavaScript, and React fundamentals with structured Git and GitHub workflows.',
        tags: [
          'HTML',
          'CSS',
          'JavaScript',
          'React fundamentals',
          'Git and GitHub',
        ],
      },
    ],
  },

  educationHeading: 'Education & foundations',

  education: [
    {
      id: 'btech-oist',
      title: 'B.Tech — CSE (AI & ML)',
      institution: 'Oriental Institute of Science and Technology, Bhopal',
      year: '2028',
      description:
        'Pursuing Bachelor of Technology in Computer Science and Engineering with a specialization in Artificial Intelligence & Machine Learning (Expected Graduation: 2028).',
    },
    {
      id: 'core-focus',
      title: 'Software, AI/ML & Programming',
      institution: 'Core Technical Foundations',
      year: 'FOCUS',
      description:
        'Developing proficiency across C++, Python, JavaScript, HTML, CSS, React fundamentals, Data Structures and Algorithms, and Git & GitHub.',
    },
    {
      id: 'project-practice',
      title: 'Applied Project Building',
      institution: 'Farmer Diary & CareerUp',
      year: 'ACTIVE',
      description:
        'Shipping deployed web applications including Farmer Diary (AI decision partner for Indian farmers) and CareerUp (resume & profile intelligence platform).',
    },
  ],

  skillGroups: [
    {
      id: 'programming',
      category: 'Programming',
      items: [
        { name: 'C++', icon: 'cpp' },
        { name: 'Python', icon: 'python' },
        { name: 'JavaScript', icon: 'javascript' },
      ],
    },
    {
      id: 'web-development',
      category: 'Web Development',
      items: [
        { name: 'HTML', icon: 'html' },
        { name: 'CSS', icon: 'css' },
        { name: 'React fundamentals', icon: 'react' },
      ],
    },
    {
      id: 'other',
      category: 'Other',
      items: [
        { name: 'Data Structures and Algorithms', icon: 'dsa' },
        { name: 'Git and GitHub', icon: 'git' },
        { name: 'Problem Solving', icon: 'problem-solving' },
      ],
    },
  ],

  skills: [
    { name: 'C++', category: 'Programming', icon: 'cpp' },
    { name: 'Python', category: 'Programming', icon: 'python' },
    { name: 'JavaScript', category: 'Programming', icon: 'javascript' },
    { name: 'HTML', category: 'Web Development', icon: 'html' },
    { name: 'CSS', category: 'Web Development', icon: 'css' },
    { name: 'React fundamentals', category: 'Web Development', icon: 'react' },
    { name: 'Data Structures and Algorithms', category: 'Other', icon: 'dsa' },
    { name: 'Git and GitHub', category: 'Other', icon: 'git' },
    { name: 'Problem Solving', category: 'Other', icon: 'problem-solving' },
  ],

  projects: [
    {
      index: '01',
      id: 'farmer-diary',
      title: 'Farmer Diary',
      tagline: 'AI Decision Partner for Indian Farmers',
      category: 'AI / AgriTech',
      technologies: [
        'React.js',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'React Router',
        'Recharts',
        'LocalStorage',
      ],
      description:
        'AI-powered decision partner for Indian farmers focused on Net Realisation, featuring Mandi Price Intelligence, Net Profit Calculator, Sell vs Store advisory, Digital Expense Diary, and Crop Disease Detection.',
      image: '/images/farmer-diary.png',
      githubUrl: 'https://github.com/guptajiankit601-gif/FarmerDiary',
      liveUrl: 'https://farmerdiary-phi.vercel.app/',
    },
    {
      index: '02',
      id: 'careerup',
      title: 'CareerUp',
      tagline: 'Your Career, One Step Ahead.',
      category: 'Your Career, One Step Ahead.',
      technologies: [
        'Next.js 14',
        'TypeScript',
        'JavaScript',
        'Tailwind CSS',
        'Gemini 2.0 Flash',
      ],
      description:
        'AI-powered resume analysis and job-matching platform helping job seekers review resumes, audit online profiles, identify skill gaps, and align keywords with target roles.',
      image: '/images/careerup.png',
      githubUrl: 'https://github.com/guptajiankit601-gif/naukri-profile-optimizer',
      liveUrl: 'https://naukri-profile-optimizer.vercel.app/',
    },
  ],

  achievementsHeading: 'Achievements & Participation',
  achievements: [
    {
      id: 'smart-samadhan-2k26',
      code: '01 / AWARD',
      title: 'Smart Samadhan 2K26 – 2nd Prize',
      team: 'Team Byte Brains',
      status: '2nd Prize • Verified',
      year: '2026',
      description:
        'Awarded 2nd Prize at Smart Samadhan 2K26 competing with Team Byte Brains.',
    },
    {
      id: 'sih-2026',
      code: '02 / PARTICIPATION',
      title: 'SIH 2026',
      team: 'Smart India Hackathon 2026',
      status: 'Project Participation • Verified',
      year: '2026',
      description:
        'Verified project participation in Smart India Hackathon (SIH) 2026.',
    },
  ],

  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/guptajiankit601-gif',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/ankit-gupta-37b7a13a0',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      url: 'https://leetcode.com/u/iamankit01/',
    },
  ],

  footer: {
    creditPrefix: 'Designed and Developed by',
    creditName: 'Ankit Gupta',
    copyrightYear: '2026',
  },
};
