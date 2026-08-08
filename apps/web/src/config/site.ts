import { DomainTrack, DayTimeline, PrizeItem, Coordinator, FaqItem, QuickFact, Organizer } from '../types/landing';

export const SITE_CONFIG = {
  name: 'HACKMATRIX 1.0',
  edition: '1.0',
  tagline: 'BUILD TODAY. SECURE TOMORROW.',
  shortTagline: '2-Day National Level Hackathon 2026',
  dates: '13–14 AUGUST 2026',
  datesRaw: {
    start: '2026-08-13',
    end: '2026-08-14',
  },
  institution: "Vignan's Institute of Information Technology (VIIT)",
  department: 'Department of Artificial Intelligence & Data Science',
  associations: ['Matrix Club', 'IEEE CIS SBC'],
  venue: 'Aryabhatta Centre for Computing, VIIT',
  broaderLocation: 'VIIT Campus, Duvvada, Visakhapatnam, Andhra Pradesh',
  teamSize: '2–4 Members',
  fee: '₹400 / Team',
  feeAmount: 400,
  prizePool: '₹10,000+',
  registrationUrl: 'https://forms.google.com', // Google Form link placeholder
  contactEmail: 'hackmatrix.viit@gmail.com',
};

export const EVENT_TIMINGS = {
  EVENT_START: '2026-08-13T09:00:00+05:30',
  DAY_ONE_END: '2026-08-13T15:00:00+05:30',
  DAY_TWO_START: '2026-08-14T09:00:00+05:30',
  EVENT_END: '2026-08-14T15:00:00+05:30',
};

export const QUICK_FACTS: QuickFact[] = [
  {
    label: 'EVENT DATES',
    value: '13–14 Aug 2026',
    subtext: 'Thursday & Friday',
    icon: 'Calendar',
  },
  {
    label: 'DURATION',
    value: '2 Days',
    subtext: 'Non-stop Innovation',
    icon: 'Clock',
  },
  {
    label: 'TEAM SIZE',
    value: '2–4 Members',
    subtext: 'Cross-disciplinary Teams',
    icon: 'Users',
  },
  {
    label: 'ENTRY FEE',
    value: '₹400',
    subtext: 'Per Registered Team',
    icon: 'Ticket',
  },
  {
    label: 'PRIZE POOL',
    value: '₹10,000+',
    subtext: 'Cash Prizes & Trophies',
    icon: 'Trophy',
  },
  {
    label: 'VENUE',
    value: 'VIIT Duvvada',
    subtext: 'Aryabhatta Computing Centre',
    icon: 'MapPin',
  },
];

export const WHY_PARTICIPATE = [
  {
    number: '01',
    title: 'INNOVATE',
    tagline: 'Bring your ideas to life.',
    desc: 'Transform raw concepts into functional prototypes using cutting-edge tech stacks under expert guidance.',
    gradient: 'from-blue-500 to-cyan-400',
  },
  {
    number: '02',
    title: 'COLLABORATE',
    tagline: 'Build with like-minded peers.',
    desc: 'Network with brilliant student developers, designers, and mentors across Andhra Pradesh and beyond.',
    gradient: 'from-cyan-400 to-indigo-500',
  },
  {
    number: '03',
    title: 'CODE',
    tagline: 'Solve real-world challenges.',
    desc: 'Tackle industry-inspired problem statements in AI, Cloud, Cybersecurity, and Robotics.',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    number: '04',
    title: 'IMPACT',
    tagline: 'Build solutions that matter.',
    desc: 'Develop sustainable, scalable solutions designed to address real societal and technological needs.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    number: '05',
    title: 'WIN',
    tagline: 'Compete for exciting prizes.',
    desc: 'Win from a pool of ₹10,000+, earn prestigious certificates, trophies, and sponsor recognition.',
    gradient: 'from-pink-500 to-amber-400',
  },
];

export const DOMAINS: DomainTrack[] = [
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    shortDesc: 'Build intelligent systems, predictive models, NLP tools, and computer vision applications.',
    fullDesc: 'Leverage modern artificial intelligence, deep learning, Large Language Models (LLMs), and computer vision to solve complex analytical and automation challenges.',
    iconName: 'BrainCircuit',
    gradient: 'from-blue-600 via-indigo-600 to-purple-600',
    accentColor: '#3b82f6',
    sampleIdeas: [
      'Autonomous Medical Diagnostic Assistant',
      'Real-time Multilingual Sign Language Translator',
      'AI-Powered Smart Traffic Optimization',
      'Predictive Maintenance for Industrial Machinery',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud Computing',
    shortDesc: 'Explore scalable microservices, serverless architectures, and distributed systems.',
    fullDesc: 'Architect resilient, scalable, cloud-native applications utilizing containerization, serverless functions, multi-cloud setups, and automated deployment pipelines.',
    iconName: 'CloudLightning',
    gradient: 'from-cyan-500 via-blue-600 to-indigo-600',
    accentColor: '#06b6d4',
    sampleIdeas: [
      'Serverless Real-Time Data Streaming Pipeline',
      'Multi-Cloud Disaster Recovery Orchestrator',
      'Distributed Edge Computing Node Manager',
      'Cloud Financial Cost Optimization Engine',
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity & Privacy',
    shortDesc: 'Build tools that protect digital infrastructure, networks, APIs, and confidential data.',
    fullDesc: 'Develop defensive security platforms, zero-trust architectures, vulnerability scanners, intrusion detection systems, and privacy-preserving protocol tools.',
    iconName: 'ShieldCheck',
    gradient: 'from-purple-600 via-fuchsia-600 to-pink-600',
    accentColor: '#a855f7',
    sampleIdeas: [
      'AI Threat Detection & Intrusion Prevention',
      'Zero-Trust Identity Authentication Gateway',
      'Automated Vulnerability & Exploit Analyzer',
      'Encrypted Decentralized Storage Network',
    ],
  },
  {
    id: 'robotics',
    title: 'Robotics & Hardware',
    shortDesc: 'Create intelligent hardware systems, IoT automation, and physical-digital interfaces.',
    fullDesc: 'Bridge software with physical hardware using microcontrollers, sensors, ROS (Robot Operating System), embedded systems, and IoT communication protocols.',
    iconName: 'Bot',
    gradient: 'from-emerald-500 via-teal-600 to-cyan-600',
    accentColor: '#10b981',
    sampleIdeas: [
      'Autonomous Warehouse Logistics Drone / Rover',
      'Smart Agriculture Soil & Crop Health Robot',
      'Haptic Teleoperation Robotic Arm',
      'IoT Environmental Safety & Gas Monitor',
    ],
  },
  {
    id: 'open-tech',
    title: 'Open Technology',
    shortDesc: 'Innovate beyond boundaries across FinTech, HealthTech, EdTech, and Sustainable Tech.',
    fullDesc: 'Unleash your creativity on open-ended problem domains. Combine multiple technologies to craft disruptive solutions for pressing social and economic challenges.',
    iconName: 'Cpu',
    gradient: 'from-amber-500 via-orange-600 to-red-600',
    accentColor: '#f59e0b',
    sampleIdeas: [
      'Decentralized Peer-to-Peer Microfinance',
      'Gamified Climate Action & Carbon Footprint Tracker',
      'Accessible Adaptive E-Learning Platform',
      'Smart City Waste Management System',
    ],
  },
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Register Team',
    desc: 'Form a team of 2–4 members and submit your registration details via the official portal.',
  },
  {
    step: '02',
    title: 'Choose Domain',
    desc: 'Select your preferred domain track (AI/ML, Cloud, Cybersecurity, Robotics, or Open Tech).',
  },
  {
    step: '03',
    title: 'Report at Venue',
    desc: 'Arrive at Aryabhatta Centre for Computing, VIIT on 13th August 2026 for check-in & briefing.',
  },
  {
    step: '04',
    title: 'Build & Prototype',
    desc: 'Code non-stop over 2 days with guidance from expert faculty and industry mentors.',
  },
  {
    step: '05',
    title: 'Present Solution',
    desc: 'Demonstrate your working prototype and present your pitch deck to the judging panel.',
  },
  {
    step: '06',
    title: 'Win & Celebrate',
    desc: 'Compete for ₹10,000+ prize pool, trophies, certificates, and networking opportunities.',
  },
];

export const TIMELINE_SCHEDULE: DayTimeline[] = [
  {
    day: 'Day 01',
    date: '13 August 2026',
    title: 'Hackathon Opening & Build Kickoff',
    items: [
      {
        time: '08:30 AM – 09:30 AM',
        title: 'Participant Check-in & Desk Registration',
        desc: 'Verification of registered teams, kit distribution, and venue seating allocation.',
        category: 'opening',
      },
      {
        time: '09:30 AM – 10:30 AM',
        title: 'Grand Inauguration & Keynote',
        desc: 'Opening remarks by VIIT Dignitaries, Dept of AI&DS HoD, Matrix Club & IEEE Representatives.',
        category: 'opening',
      },
      {
        time: '10:30 AM',
        title: 'Hacking Phase 1 Begins',
        desc: 'Teams commence problem statement selection, architecture design, and coding.',
        category: 'hacking',
      },
      {
        time: '01:00 PM – 01:45 PM',
        title: 'Networking & Lunch Break',
        desc: 'Refuel and interact with fellow participating teams and domain mentors.',
        category: 'mentorship',
      },
      {
        time: '01:45 PM – 03:30 PM',
        title: 'Mentorship Checkpoint 1 & Sprint',
        desc: 'Faculty & domain experts review initial prototypes and technical direction.',
        category: 'mentorship',
      },
    ],
  },
  {
    day: 'Day 02',
    date: '14 August 2026',
    title: 'Refinement, Judging & Award Ceremony',
    items: [
      {
        time: '09:00 AM – 11:30 AM',
        title: 'Final Coding Sprint & Integration',
        desc: 'Polishing UI/UX, refining model accuracy, testing endpoints, and preparing pitch slide decks.',
        category: 'hacking',
      },
      {
        time: '11:30 AM – 12:30 PM',
        title: 'Project Submission Freeze',
        desc: 'Final code submission, repository locking, and demonstration setup.',
        category: 'submission',
      },
      {
        time: '01:00 PM – 02:30 PM',
        title: 'Grand Judging & Pitch Presentations',
        desc: 'Teams present live working demos to the expert jury panel at Aryabhatta Centre.',
        category: 'judging',
      },
      {
        time: '02:30 PM – 03:30 PM',
        title: 'Valedictory & Prize Distribution',
        desc: 'Announcement of Winners, Runner-ups, Track Awards, and Certificate Distribution.',
        category: 'opening',
      },
    ],
  },
];

export const PRIZES: PrizeItem[] = [
  {
    title: 'CHAMPIONS (OVERALL WINNER)',
    amount: '₹10,000+',
    desc: 'Grand Winner Trophy + Cash Prize + Winner Certificates + IEEE CIS Special Commendation',
    highlight: true,
  },
  {
    title: 'RUNNER UP',
    amount: 'Exciting Cash Award',
    desc: 'Runner-up Trophy + Cash Prize + Certificates of Excellence',
  },
  {
    title: 'DOMAIN TRACK WINNERS',
    amount: 'Special Track Awards',
    desc: 'Best AI Solution, Best Cloud Architecture, Best Security Tool, Best Hardware Prototype',
  },
  {
    title: 'ALL PARTICIPANTS',
    amount: 'Official Certificates',
    desc: 'Official Participation Certificates issued by VIIT AI&DS Dept & IEEE CIS SBC',
  },
];

export const RULES = [
  {
    title: 'Team Composition',
    desc: 'Teams must consist of 2 to 4 members. Cross-year and inter-departmental teams are encouraged.',
  },
  {
    title: 'Registration Fee',
    desc: 'Registration fee is ₹400 per team, payable during registration confirmation.',
  },
  {
    title: 'Original Code',
    desc: 'All core project code must be written during the hackathon hours. Open-source libraries are permitted with attribution.',
  },
  {
    title: 'On-Site Presence',
    desc: 'Participants must be present at Aryabhatta Centre for Computing, VIIT during specified event timings (9:00 AM – 3:30 PM).',
  },
  {
    title: 'Judging Criteria',
    desc: 'Projects will be evaluated on Innovation (30%), Technical Complexity (30%), Practical Impact (20%), and Presentation (20%).',
  },
  {
    title: 'Code of Conduct',
    desc: 'Participants must maintain professional ethics, respect mentors and fellow hackers, and adhere to VIIT campus guidelines.',
  },
];

export const ORGANIZERS: Organizer[] = [
  {
    name: "Vignan's Institute of Information Technology (VIIT)",
    role: 'HOST INSTITUTION',
    desc: 'Autonomous institution accredited by NAAC with A+ Grade, pioneer in engineering education in Visakhapatnam.',
    badge: 'NAAC A+',
    isPrimary: true,
  },
  {
    name: 'Department of AI & Data Science',
    role: 'ORGANIZING DEPARTMENT',
    desc: 'Premier department empowering students with advanced machine intelligence, analytics, and research capabilities.',
    isPrimary: true,
  },
  {
    name: 'Matrix Club',
    role: 'IN ASSOCIATION WITH',
    desc: 'The official technical student club driving innovation, hackathons, coding workshops, and peer collaboration at VIIT.',
  },
  {
    name: 'IEEE CIS SBC',
    role: 'IN ASSOCIATION WITH',
    desc: 'IEEE Computational Intelligence Society Student Branch Chapter, fostering technical excellence and professional growth.',
  },
];

export const FACULTY_COORDINATORS: Coordinator[] = [
  {
    name: 'Dr. P. Visweswara Rao',
    role: 'Faculty Coordinator',
    dept: 'Associate Professor, AI&DS',
    type: 'faculty',
  },
  {
    name: 'Dr. J. Peter Praveen',
    role: 'Faculty Coordinator',
    dept: 'Deputy HoD, AI&DS',
    type: 'faculty',
  },
];

export const STUDENT_COORDINATORS: Coordinator[] = [
  {
    name: 'S. Manohar',
    role: 'Student Lead Coordinator',
    dept: 'AI & Data Science',
    type: 'student',
  },
  {
    name: 'M. Sai Deepika',
    role: 'Student Lead Coordinator',
    dept: 'AI & Data Science',
    type: 'student',
  },
  {
    name: 'B. Chaitanya Surya Deva',
    role: 'Student Coordinator',
    dept: 'AI & Data Science',
    type: 'student',
  },
  {
    name: 'R. D. V. Prasad',
    role: 'Student Coordinator',
    dept: 'AI & Data Science',
    type: 'student',
  },
  {
    name: 'S. Rohit',
    role: 'Student Coordinator',
    dept: 'AI & Data Science',
    type: 'student',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is HackMatrix 1.0?',
    answer: 'HackMatrix 1.0 is a premier 2-day national level hackathon organized by the Department of Artificial Intelligence & Data Science at Vignan’s Institute of Information Technology (VIIT), in association with Matrix Club and IEEE CIS SBC.',
    category: 'general',
  },
  {
    id: 'faq-2',
    question: 'When and where will HackMatrix 1.0 take place?',
    answer: 'The event takes place on 13th and 14th August 2026 at the Aryabhatta Centre for Computing, VIIT Campus, Duvvada, Visakhapatnam.',
    category: 'general',
  },
  {
    id: 'faq-3',
    question: 'What is the team size requirement?',
    answer: 'Teams must consist of 2 to 4 members. You can form teams across different years and departments.',
    category: 'registration',
  },
  {
    id: 'faq-4',
    question: 'What is the registration fee?',
    answer: 'The registration fee is ₹400 per team (covers the entire team of 2–4 members). Details for payment are provided upon registration.',
    category: 'registration',
  },
  {
    id: 'faq-5',
    question: 'What problem domains can we hack on?',
    answer: 'You can choose from 5 main domains: AI / Machine Learning, Cloud Computing, Cybersecurity & Privacy, Robotics & Hardware, and Open Technology.',
    category: 'rules',
  },
  {
    id: 'faq-6',
    question: 'What are the prizes for winners?',
    answer: 'There is a total prize pool of ₹10,000+ along with trophies, track awards, and certificates of excellence for top teams, plus participation certificates for all registered hackers.',
    category: 'general',
  },
  {
    id: 'faq-7',
    question: 'Are hardware projects allowed in Robotics domain?',
    answer: 'Yes! Microcontrollers (Arduino, Raspberry Pi, ESP32, ROS setups) and sensors are fully supported for the Robotics & Hardware domain.',
    category: 'rules',
  },
  {
    id: 'faq-8',
    question: 'How do I register my team?',
    answer: 'Click any "REGISTER NOW" button on this website to open the registration form. Complete your team details and submit before the registration deadline.',
    category: 'registration',
  },
];
