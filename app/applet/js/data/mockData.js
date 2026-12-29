/**
 * SAKYIX Application Data Store & Mock Data
 * Sidebar items, Dashboard KPIs, Mentors, Activities, Communities, Students list, Messages.
 */

export const sidebarItems = [
  { id: 'dashboard', label: 'Home Dashboard', icon: 'layout-dashboard', category: 'Main' },
  { id: 'discover', label: 'Discover Students', icon: 'users', category: 'Network' },
  { id: 'colleges', label: 'Top Colleges', icon: 'graduation-cap', category: 'Network' },
  { id: 'medical_hub', label: 'MBBS & Medical Hub', icon: 'activity', category: 'Special Hubs' },
  { id: 'aiims_network', label: 'AIIMS Network', icon: 'shield-check', category: 'Special Hubs' },
  { id: 'engineering_hub', label: 'Engineering Hub', icon: 'cpu', category: 'Special Hubs' },
  { id: 'mentors', label: 'Find a Mentor', icon: 'user-check', category: 'Guidance' },
  { id: 'ask_question', label: 'Ask a Question', icon: 'help-circle', category: 'Community' },
  { id: 'community', label: 'Student Community', icon: 'message-square', category: 'Community' },
  { id: 'messages', label: 'Messages', icon: 'mail', category: 'Communication' },
  { id: 'study_groups', label: 'Study Groups', icon: 'book-open', category: 'Learning' },
  { id: 'career', label: 'Career Guidance', icon: 'trending-up', category: 'Guidance' },
  { id: 'events', label: 'Events & Webinars', icon: 'calendar', category: 'Learning' },
  { id: 'ai_assistant', label: 'AI Learning Assistant', icon: 'bot', category: 'Tools' },
  { id: 'saved', label: 'Saved Profiles', icon: 'bookmark', category: 'Personal' },
  { id: 'notifications', label: 'Notifications', icon: 'bell', category: 'Personal' },
  { id: 'profile', label: 'My Profile', icon: 'user', category: 'Settings' },
  { id: 'admin', label: 'Admin Panel', icon: 'shield', category: 'Settings' },
  { id: 'settings', label: 'Settings', icon: 'settings', category: 'Settings' },
  { id: 'help', label: 'Help & Support', icon: 'info', category: 'Settings' },
  { id: 'logout', label: 'Logout', icon: 'log-out', category: 'Settings' }
];

export const dashboardStats = [
  { title: 'Total Registered Students', value: '48,250', change: '+12% this month', icon: 'users' },
  { title: 'Verified Students', value: '42,100', change: '98% verification rate', icon: 'check-circle' },
  { title: 'Verified Mentors', value: '1,420', change: '+45 new this week', icon: 'award' },
  { title: 'Total Colleges & Universities', value: '650+', change: 'Pan-India & Global', icon: 'building' },
  { title: 'My Connections', value: '348', change: '+14 pending review', icon: 'user-plus' },
  { title: 'Pending Requests', value: '12', change: 'Action required', icon: 'clock' },
  { title: 'Upcoming Guidance Sessions', value: '4', change: 'Next in 2 hours', icon: 'calendar' },
  { title: 'Active Study Groups', value: '18', change: '3 unread messages', icon: 'book' }
];

export const currentUser = {
  id: 'u0',
  name: 'Aarav Sharma',
  email: 'aarav.sharma@sakyix.edu',
  role: 'College Student',
  college: 'AIIMS New Delhi',
  educationLevel: 'Undergraduate (UG)',
  course: 'MBBS',
  department: 'Medicine & Surgery',
  year: 'Final Year (Year 4)',
  semester: 'Semester 8',
  location: 'New Delhi, India',
  connections: 348,
  savedProfiles: 24,
  avatarText: 'AS',
  verified: true,
  bio: 'Passionate future surgeon & medical researcher. Passionate about AI in healthcare and clinical diagnostics.',
  skills: ['Clinical Diagnostics', 'Python', 'PyTorch', 'Medical Research', 'Cardiology', 'Surgery'],
  interests: ['Neuroscience', 'Artificial Intelligence', 'HealthTech', 'Public Health'],
  entranceExams: ['NEET UG (AIR 142)', 'NEET PG Aspirant'],
  careerGoals: 'Cardiothoracic Surgeon & Medical AI Researcher',
  researchInterests: ['Deep Learning in ECG Analysis', 'Minimally Invasive Cardiac Surgery'],
  guidanceSubjects: ['Human Anatomy', 'Physiology', 'Pathology Basics', 'NEET UG Prep'],
  certificates: ['Advanced Cardiac Life Support (ACLS)', 'Machine Learning Specialization (Coursera)', 'ICMR Research Fellowship'],
  projects: [
    { title: 'AI-Assisted ECG Arrhythmia Detector', desc: 'Developed a convolutional neural network model achieving 96% accuracy on 12-lead ECG classification.' },
    { title: 'Post-Op Recovery Tracker', desc: 'Clinical study on post-operative recovery metrics for bypass surgery patients.' }
  ]
};

export const studentsList = [
  {
    id: 'u1',
    name: 'Dr. Sneha Roy',
    role: 'College Student',
    college: 'AIIMS New Delhi',
    educationLevel: 'Postgraduate (PG)',
    course: 'MD / MS',
    department: 'Cardiology',
    year: 'Year 2 Resident',
    semester: 'Semester 4',
    location: 'New Delhi, India',
    verified: true,
    avatarText: 'SR',
    bio: 'Junior Resident in Cardiology. Passionate about electrophysiology and clinical cardiology research.',
    skills: ['Cardiology', 'Echo', 'ECG Analysis', 'Clinical Trials', 'Biostatistics'],
    interests: ['Heart Failure', 'Preventive Cardiology', 'Medical Writing'],
    entranceExams: ['NEET PG (AIR 85)', 'INICET'],
    careerGoals: 'Interventional Cardiologist',
    researchInterests: ['Coronary Artery Disease in Young Adults'],
    guidanceSubjects: ['Cardiology', 'Pharmacology', 'NEET PG Guidance'],
    certificates: ['Cardio-Pulmonary Resuscitation Instructor', 'GCP Certified'],
    projects: [{ title: 'Stent Thrombosis Risk Factors', desc: 'Retrospective analysis of 500 cases.' }],
    avatarColor: '#1E5CFF'
  },
  {
    id: 'u2',
    name: 'Karan Verma',
    role: 'College Student',
    college: 'IIT Bombay',
    educationLevel: 'Undergraduate (UG)',
    course: 'B.Tech / B.E.',
    department: 'Computer Science & Engineering',
    year: 'Final Year (Year 4)',
    semester: 'Semester 8',
    location: 'Mumbai, India',
    verified: true,
    avatarText: 'KV',
    bio: 'AI enthusiast & systems engineer. Building distributed systems and deep learning models for healthcare.',
    skills: ['Python', 'C++', 'PyTorch', 'Distributed Systems', 'React', 'Kubernetes'],
    interests: ['Generative AI', 'Robotics', 'Open Source'],
    entranceExams: ['JEE Advanced (AIR 310)', 'GATE CS'],
    careerGoals: 'AI Research Scientist & Systems Architect',
    researchInterests: ['Large Language Models for Code Generation'],
    guidanceSubjects: ['Data Structures & Algorithms', 'Machine Learning', 'System Design'],
    certificates: ['AWS Certified Solutions Architect', 'Google Cloud Professional ML Engineer'],
    projects: [{ title: 'MedLLM Fine-Tuning', desc: 'Fine-tuned 7B parameter open-source model on medical literature.' }],
    avatarColor: '#10B981'
  },
  {
    id: 'u3',
    name: 'Meera Menon',
    role: 'College Student',
    college: 'IIT Delhi',
    educationLevel: 'Undergraduate (UG)',
    course: 'B.Tech / B.E.',
    department: 'Biotechnology',
    year: 'Year 3',
    semester: 'Semester 6',
    location: 'New Delhi, India',
    verified: true,
    avatarText: 'MM',
    bio: 'Biotech undergrad focusing on bioinformatics, gene editing, and computational biology.',
    skills: ['Bioinformatics', 'CRISPR Data Analysis', 'R', 'Python', 'Molecular Biology'],
    interests: ['Synthetic Biology', 'Genomics', 'Bio-entrepreneurship'],
    entranceExams: ['JEE Advanced (AIR 1420)', 'KVPY Fellow'],
    careerGoals: 'Genomics Researcher',
    researchInterests: ['CRISPR off-target prediction algorithms'],
    guidanceSubjects: ['Genetics', 'Biochemistry', 'Bioinformatics'],
    certificates: ['Bioinformatics Specialization (JHU)', 'CRISPR Workshop Certificate'],
    projects: [{ title: 'Genomic Variant Caller', desc: 'Python pipeline for identifying single nucleotide polymorphisms.' }],
    avatarColor: '#F59E0B'
  },
  {
    id: 'u4',
    name: 'Rahul Deshmukh',
    role: 'College Student',
    college: 'CMC Vellore',
    educationLevel: 'Undergraduate (UG)',
    course: 'MBBS',
    department: 'Medicine & Surgery',
    year: 'Year 3',
    semester: 'Semester 6',
    location: 'Vellore, Tamil Nadu',
    verified: true,
    avatarText: 'RD',
    bio: 'Medical student with a strong interest in neurology, neurosurgery, and medical ethics.',
    skills: ['Neuroanatomy', 'Clinical Examination', 'Medical Ethics', 'Neurobiology'],
    interests: ['Brain-Computer Interfaces', 'Neurosurgery'],
    entranceExams: ['NEET UG (AIR 520)'],
    careerGoals: 'Academic Neurosurgeon',
    researchInterests: ['Glioma biomarkers'],
    guidanceSubjects: ['Neuroanatomy', 'General Pathology'],
    certificates: ['Basic Life Support (BLS)', 'Neuro-Oncology Symposium Attendee'],
    projects: [{ title: 'Stroke Rehabilitation Outcomes', desc: 'Observational study on post-stroke motor recovery.' }],
    avatarColor: '#8B5CF6'
  },
  {
    id: 'u5',
    name: 'Ananya Iyer',
    role: 'College Student',
    college: 'IIT Madras',
    educationLevel: 'Undergraduate (UG)',
    course: 'B.Tech / B.E.',
    department: 'Electrical Engineering',
    year: 'Final Year (Year 4)',
    semester: 'Semester 8',
    location: 'Chennai, India',
    verified: true,
    avatarText: 'AI',
    bio: 'Electrical & electronics engineer working on autonomous vehicles and embedded control systems.',
    skills: ['Embedded C', 'MATLAB', 'Control Systems', 'Verilog', 'PCB Design'],
    interests: ['Electric Vehicles', 'Smart Grids', 'Robotics'],
    entranceExams: ['JEE Advanced (AIR 480)'],
    careerGoals: 'Autonomous Systems Engineer',
    researchInterests: ['Sensor fusion in autonomous driving'],
    guidanceSubjects: ['Circuit Theory', 'Signal Processing', 'Control Systems'],
    certificates: ['TI Embedded Systems Design Certificate'],
    projects: [{ title: 'LiDAR-based Obstacle Avoidance', desc: 'Real-time obstacle detection on STM32 microcontroller.' }],
    avatarColor: '#EC4899'
  }
];

export const communityHubs = {
  medical: [
    { id: 'mh1', name: 'MBBS Students', members: 14200, unread: 5, desc: 'Official hub for undergraduate medical students across India and globally.' },
    { id: 'mh2', name: 'AIIMS Students', members: 4800, unread: 2, desc: 'Network of AIIMS medical scholars sharing clinical cases and notes.' },
    { id: 'mh3', name: 'NEET Preparation', members: 28500, unread: 14, desc: 'High-yield study tips, question banks, and motivational support for NEET UG & PG.' },
    { id: 'mh4', name: 'Medical Education', members: 9200, unread: 0, desc: 'Curriculum updates, clinical rotation advice, and residency guidance.' },
    { id: 'mh5', name: 'Medical Research', members: 6100, unread: 3, desc: 'Collaborate on ICMR projects, paper writing, and medical journals.' },
    { id: 'mh6', name: 'Subject Discussions', members: 12400, unread: 8, desc: 'Anatomy, Pharmacology, Pathology, Surgery, and Medicine deep dives.' }
  ],
  engineering: [
    { id: 'eh1', name: 'Computer Science', members: 31000, unread: 19, desc: 'Algorithms, system design, coding interviews, and open-source projects.' },
    { id: 'eh2', name: 'Information Science', members: 11200, unread: 4, desc: 'Data management, cloud computing, and enterprise software engineering.' },
    { id: 'eh3', name: 'Electronics & Communication', members: 18500, unread: 7, desc: 'VLSI, embedded systems, IoT, and communication networks.' },
    { id: 'eh4', name: 'Electrical Engineering', members: 14300, unread: 2, desc: 'Power systems, electric vehicles, and renewable energy grids.' },
    { id: 'eh5', name: 'Mechanical Engineering', members: 15600, unread: 6, desc: 'CAD design, robotics, thermodynamics, and manufacturing.' },
    { id: 'eh6', name: 'Artificial Intelligence', members: 27400, unread: 22, desc: 'Deep learning, computer vision, NLP, and agentic workflows.' },
    { id: 'eh7', name: 'Data Science', members: 19800, unread: 11, desc: 'Statistics, data pipelines, pandas, SQL, and predictive modeling.' },
    { id: 'eh8', name: 'Project Development', members: 16500, unread: 9, desc: 'Hackathons, capstone projects, and startup MVPs.' }
  ],
  university: [
    { id: 'uh1', name: 'Top Colleges', members: 22000, unread: 8, desc: 'Discussions across IITs, AIIMS, NITs, BITS, and Ivy League peers.' },
    { id: 'uh2', name: 'University Students', members: 45000, unread: 15, desc: 'General campus life, hostel tips, and university festivals.' },
    { id: 'uh3', name: 'Higher Education', members: 18000, unread: 3, desc: 'MS/PhD applications, GRE/GMAT prep, and scholarship guidance.' },
    { id: 'uh4', name: 'Research Opportunities', members: 12500, unread: 6, desc: 'Fellowships, summer research internships, and lab openings.' },
    { id: 'uh5', name: 'International Education', members: 9800, unread: 1, desc: 'Study abroad in US, UK, Germany, Canada, and Singapore.' }
  ],
  study: [
    { id: 'sh1', name: 'Group Study', members: 24000, unread: 12, desc: 'Pomodoro rooms, virtual study halls, and accountability partners.' },
    { id: 'sh2', name: 'Notes Sharing', members: 38000, unread: 25, desc: 'Verified peer-written lecture notes, cheat sheets, and summaries.' },
    { id: 'sh3', name: 'Doubt Clearing', members: 19000, unread: 7, desc: 'Get academic doubts solved by top mentors and senior peers in minutes.' },
    { id: 'sh4', name: 'Examination Preparation', members: 32000, unread: 18, desc: 'Mock tests, previous year papers, and time management strategies.' },
    { id: 'sh5', name: 'Academic Discussions', members: 15400, unread: 4, desc: 'Intellectual debates, paper reviews, and scientific theories.' }
  ]
};

export const messagesData = [
  {
    id: 'm1',
    recipientName: 'Dr. Sneha Roy',
    recipientRole: 'Cardiology Resident • AIIMS Delhi',
    avatar: 'SR',
    online: true,
    lastMessage: 'Let us review the ECG arrhythmia dataset tomorrow at 5 PM.',
    time: '10:30 AM',
    unreadCount: 2,
    messages: [
      { sender: 'them', text: 'Hi Aarav! Saw your ECG AI project, extremely impressive work.', time: '10:15 AM' },
      { sender: 'me', text: 'Thank you Dr. Roy! Would love your clinical feedback on the dataset annotations.', time: '10:20 AM' },
      { sender: 'them', text: 'Let us review the ECG arrhythmia dataset tomorrow at 5 PM.', time: '10:30 AM' }
    ]
  },
  {
    id: 'm2',
    recipientName: 'Karan Verma',
    recipientRole: 'CS Final Year • IIT Bombay',
    avatar: 'KV',
    online: true,
    lastMessage: 'The pull request for the MedLLM repository has been merged!',
    time: 'Yesterday',
    unreadCount: 0,
    messages: [
      { sender: 'them', text: 'Hey Aarav, check out the fine-tuning script I pushed.', time: 'Yesterday' },
      { sender: 'me', text: 'Checking it right now. Looks super clean.', time: 'Yesterday' },
      { sender: 'them', text: 'The pull request for the MedLLM repository has been merged!', time: 'Yesterday' }
    ]
  },
  {
    id: 'm3',
    recipientName: 'Meera Menon',
    recipientRole: 'Biotech Undergrad • IIT Delhi',
    avatar: 'MM',
    online: false,
    lastMessage: 'Thanks for sharing the bioinformatics notes!',
    time: '2 days ago',
    unreadCount: 0,
    messages: [
      { sender: 'them', text: 'Thanks for sharing the bioinformatics notes!', time: '2 days ago' }
    ]
  }
];

export const recentActivities = [
  { id: 1, text: 'Dr. Priya Nair accepted your mentorship connection request.', time: '10 mins ago', type: 'success' },
  { id: 2, text: 'New comment on your discussion post in AIIMS Study Circle.', time: '1 hour ago', type: 'info' },
  { id: 3, text: 'Upcoming webinar: "Future of Neural Engineering & Brain-Computer Interfaces" starts at 4:00 PM.', time: '3 hours ago', type: 'warning' },
  { id: 4, text: 'Your profile reached 1,200 profile views this week.', time: '1 day ago', type: 'info' }
];

export const recommendedMentors = [
  { id: 1, name: 'Dr. Rajesh Kumar', role: 'Senior Cardiologist & Professor', institution: 'AIIMS Delhi', expertise: 'Cardiology, Clinical Research', rating: '4.9 (120 reviews)', avatar: 'RK' },
  { id: 2, name: 'Prof. Ananya Iyer', role: 'Head of AI & Robotics Dept', institution: 'IIT Bombay', expertise: 'Machine Learning, Neural Networks', rating: '4.8 (95 reviews)', avatar: 'AI' },
  { id: 3, name: 'Dr. Vikramaditya Sen', role: 'Senior Neurosurgeon', institution: 'CMC Vellore', expertise: 'Neurosurgery, Neurology', rating: '5.0 (210 reviews)', avatar: 'VS' }
];

export const communityDiscussions = [
  { id: 1, title: 'Tips for clearing NEET PG & USMLE in the same attempt?', author: 'Dr. Sneha Roy', replies: 42, upvotes: 128, time: '2 hours ago' },
  { id: 2, title: 'Best open-source datasets for medical image segmentation using PyTorch', author: 'Karan Verma', replies: 18, upvotes: 74, time: '5 hours ago' },
  { id: 3, title: 'How to secure research internships at top global universities as an undergraduate student?', author: 'Meera Menon', replies: 31, upvotes: 110, time: '1 day ago' }
];

export const countryList = ['India', 'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'Singapore', 'Japan'];
export const stateList = ['Delhi NCR', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Uttar Pradesh', 'Telangana', 'West Bengal', 'Gujarat', 'Kerala', 'Rajasthan'];
export const collegeList = ['AIIMS New Delhi', 'IIT Bombay', 'IIT Delhi', 'CMC Vellore', 'IIT Madras', 'BITS Pilani', 'JIPMER Puducherry', 'King Georges Medical University', 'IIT Kanpur', 'IISc Bangalore'];
export const educationLevels = ['High School / 12th', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Doctorate (PhD)', 'Post-Doctorate'];
export const coursesList = ['MBBS', 'B.Tech / B.E.', 'B.Sc', 'B.A.', 'MD / MS', 'M.Tech', 'B.Pharm', 'LLB'];
export const departmentsList = ['Medicine & Surgery', 'Computer Science & Engineering', 'Electrical Engineering', 'Mechanical Engineering', 'Biotechnology', 'Cardiology', 'Neurology', 'Physics', 'Business Administration'];
export const academicYears = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5 / Final', 'Graduated'];
