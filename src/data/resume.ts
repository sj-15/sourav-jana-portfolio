export const resume = {
  name: 'Sourav Jana',
  location: 'Kolkata, India',
  email: 'souravjana.official@outlook.com',
  phone: '+91 8436721986',
  links: {
    linkedin: 'https://linkedin.com/in/sourav-jana15',
    github: 'https://github.com/sj-15',
    codechef: 'https://www.codechef.com/users/sj_15',
    leetcode: 'https://leetcode.com/sj_15/'
  },
  headline: 'Backend Software Engineer',
  summary: 'Backend software engineer with production experience in Java and Spring Boot, combining analytical problem-solving with cross-functional stakeholder collaboration to deliver reliable, on-time software.',
  focus: ['Java', 'Spring Boot', 'REST APIs', 'Production reliability'],
  telemetry: [
    { value: '100%', label: 'SLA compliance', note: 'Across 20–25 incidents per sprint' },
    { value: '27%', label: 'Fewer sensors', note: 'Directional sensor optimization' },
    { value: '1M+', label: 'Connections', note: 'Event-tech chat platform' },
    { value: '500+', label: 'Students reached', note: 'Technical community leadership' }
  ],
  experience: [
    {
      company: 'Tata Consultancy Services (TCS)',
      role: 'Systems Engineer',
      location: 'Kolkata',
      period: 'Jan 2025 — Present',
      type: 'Production engineering',
      impact: [
        'Maintained platform reliability for Field Engineers across multiple global regions by engineering and debugging backend and full-stack features in Java and Angular.',
        'Achieved 100% SLA compliance across 20–25 incidents resolved per sprint, applying root cause analysis to isolate defects within a 24–36 hour window.',
        'Shipped 12+ defects and user stories through logic-level enhancements and stakeholder coordination in an Agile/Scrum environment using Rally.'
      ],
      technical: [
        'Java and Angular feature engineering across a globally used Field Experience platform.',
        'Structured incident triage and root cause analysis within a 24–36 hour resolution window.',
        'Agile/Scrum delivery, Rally work tracking, and cross-functional collaboration with regional stakeholders.'
      ],
      stack: ['Java', 'Angular', 'Rally', 'Agile / Scrum', 'Root Cause Analysis']
    },
    {
      company: 'Teks Mobile',
      role: 'SDE Intern',
      location: 'Kolkata',
      period: 'May 2024 — Jul 2024',
      type: 'Event technology',
      impact: [
        'Built core chat-system features for an event-tech platform supporting 1M+ user connections across 100+ countries.',
        'Integrated WhatsApp APIs into engagement workflows supporting 10K+ events, streamlining communication and query handling for a global client base.'
      ],
      technical: [
        'Developed chat-system features using React, Java, and SQL.',
        'Integrated WhatsApp APIs and coordinated requirements with stakeholders.'
      ],
      stack: ['React', 'Java', 'SQL', 'WhatsApp APIs']
    }
  ],
  projects: [
    {
      id: 'sensor-network',
      title: 'Directional Sensor Network Optimization',
      category: 'Algorithms & Optimization',
      filters: ['All', 'Algorithms'],
      period: 'Jun 2022 — Feb 2024',
      summary: 'Optimizing directional sensor deployment while preserving coverage.',
      problem: 'Hardware deployment and ongoing maintenance required a more efficient sensor placement strategy without compromising network coverage.',
      architecture: 'Designed and implemented a C++ optimization algorithm, then derived deployment guidelines from the optimized results.',
      outcome: ['27% decrease in required directional sensors', '18% reduction in maintenance effort'],
      stack: ['C++', 'STL', 'Optimization Algorithms'],
      detail: 'The project focused on the trade-off between deployment footprint, coverage requirements, and maintenance effort. The resume records the measured reductions; it does not specify the underlying optimization technique or evaluation dataset.',
      link: ''
    },
    {
      id: 'notnon',
      title: '!non(notnon)',
      category: 'Realtime Applications',
      filters: ['All', 'Backend & APIs', 'Mobile'],
      period: 'Nov 2022 — Jul 2023',
      summary: 'A pseudonymous social networking platform with real-time communication and content moderation.',
      problem: 'A social platform needed pseudonymous interaction alongside responsive communication and moderation capabilities.',
      architecture: 'Built end-to-end with a Flutter client, Node.js and Express.js services, Socket.IO for real-time communication, and Firebase.',
      outcome: ['Working real-time communication', 'Content moderation capabilities'],
      stack: ['Flutter', 'Node.js', 'Express.js', 'Socket.IO', 'Firebase'],
      detail: 'The resume identifies the platform capabilities and technology stack but does not list deployment scale, user counts, or public demo availability.',
      link: 'https://github.com/sj-15/not_non/tree/main/not_non'
    }
  ],
  skills: [
    { group: 'Languages', items: ['Java', 'C++', 'JavaScript'] },
    { group: 'Backend & APIs', items: ['Spring Boot', 'Node.js', 'Express.js', 'REST APIs'] },
    { group: 'Frontend & Mobile', items: ['Angular', 'React', 'Flutter'] },
    { group: 'Data & Platform', items: ['SQL', 'MongoDB', 'Firebase'] },
    { group: 'Tools & Testing', items: ['GTest', 'Git', 'Docker', 'VS Code', 'Eclipse', 'Android Studio'] },
    { group: 'Engineering Foundations', items: ['Data Structures & Algorithms', 'OOP', 'Multithreading', 'Basic System Design'] }
  ],
  certifications: [
    { name: 'Claude Certified Developer — Foundations (CCDV-F)', date: 'Aug 2026' }
  ],
  awards: [
    { name: 'TCS Technical Excellence Award', date: '2026', description: 'For outstanding technical contribution and delivery on the Field Experience (FX) platform.' },
    { name: 'TCS “On The Spot” Award', date: '2025', description: 'For outstanding contribution to a global FX application within the first year of joining.' }
  ],
  competitiveProgramming: [
    { platform: 'CodeChef', rating: '1976' },
    { platform: 'LeetCode', rating: '1663' }
  ],
  education: {
    institution: 'Dr. B. C. Roy Engineering College, Durgapur',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    period: 'Nov 2020 — Jul 2024',
    result: 'CGPA 8.55/10 (approx. 3.5/4.0)'
  },
  leadership: {
    organization: 'iCoders',
    role: 'President',
    institution: 'Dr. B. C. Roy Engineering College',
    period: 'Jul 2023 — Jun 2024',
    impact: 'Led a 2,000+ member technical club, managing a core team of 7 and organizing coding contests, hackathons, placement seminars, and technical sessions that impacted 500+ students.'
  }
} as const
