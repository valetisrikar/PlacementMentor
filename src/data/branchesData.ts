import { EngineeringBranch, CareerPathOption, RoadmapSemester, QuizQuestion, InterviewQ, CompanyRecruiter } from '../types';

export const BRANCH_LIST: EngineeringBranch[] = [
  'CSE',
  'IT',
  'AI & Data Science',
  'ECE',
  'EE',
  'Mechanical',
  'Mechatronics/Robotics',
  'Civil',
  'Chemical',
  'Biotechnology',
  'Aerospace',
  'Automobile',
  'Other',
];

export const GENERAL_APTITUDE_QUIZ: QuizQuestion[] = [
  {
    id: 'apt-1',
    question: 'A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?',
    options: ['120 metres', '150 metres', '180 metres', '324 metres'],
    correctAnswer: 1,
    explanation: 'Speed = 60 * (5/18) m/s = 50/3 m/s. Time = 9 seconds. Length = Speed * Time = (50/3) * 9 = 150 metres.',
  },
  {
    id: 'apt-2',
    question: 'If log(x) + log(x-3) = 1, then the value of x is:',
    options: ['5', '2', '10', '5 or -2'],
    correctAnswer: 0,
    explanation: 'log(x(x-3)) = 1 = log(10). So x^2 - 3x = 10 => x^2 - 3x - 10 = 0 => (x-5)(x+2) = 0. Since x > 3, x = 5.',
  },
  {
    id: 'apt-3',
    question: 'Find the missing number in the series: 4, 9, 19, 39, 79, ?',
    options: ['149', '159', '169', '179'],
    correctAnswer: 1,
    explanation: 'Pattern is *2 + 1. (4*2+1=9, 9*2+1=19, 19*2+1=39, 39*2+1=79, 79*2+1=159).',
  },
  {
    id: 'apt-4',
    question: 'A person crosses a 600 m long street in 5 minutes. What is his speed in km per hour?',
    options: ['3.6 km/hr', '7.2 km/hr', '8.4 km/hr', '10 km/hr'],
    correctAnswer: 1,
    explanation: 'Distance = 600m = 0.6 km. Time = 5 min = 5/60 hr = 1/12 hr. Speed = 0.6 / (1/12) = 7.2 km/hr.',
  },
];

export const REASONING_QUIZ: QuizQuestion[] = [
  {
    id: 'reas-1',
    question: 'If in a certain code, COMPUTER is written as RFUVQNPC, how is MEDICINE written in the same code?',
    options: ['EOJDJEFM', 'EOJDEJFM', 'MFEJDJOE', 'EOJDJEFN'],
    correctAnswer: 0,
    explanation: 'The word is divided into two halves and reversed with each letter shifted or reversed. Alternatively, check reverse letter shifts. Correct mapped code is EOJDJEFM.',
  },
  {
    id: 'reas-2',
    question: 'Statement: All pens are books. All books are pencils. Conclusion I: All pens are pencils. Conclusion II: Some pencils are pens.',
    options: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'],
    correctAnswer: 2,
    explanation: 'Since all pens are books and all books are pencils, all pens are directly inside pencils. Therefore, both conclusions logically follow.',
  },
];

export const VERBAL_QUIZ: QuizQuestion[] = [
  {
    id: 'verb-1',
    question: 'Choose the synonym of the word: EPHEMERAL',
    options: ['Permanent', 'Transient', 'Profound', 'Lucid'],
    correctAnswer: 1,
    explanation: 'Ephemeral means lasting for a very short time; transient is its direct synonym.',
  },
  {
    id: 'verb-2',
    question: 'Identify the grammatically correct sentence:',
    options: [
      'Neither of the students have submitted their assignment.',
      'Neither of the students has submitted his or her assignment.',
      'Neither of the students have submitted his assignment.',
      'Neither of the students has submitted their assignments.',
    ],
    correctAnswer: 1,
    explanation: '"Neither" is singular and takes a singular verb ("has"). "Neither of the students has submitted his or her assignment" is grammatically precise.',
  },
];

export const BRANCH_DATA_MAP: Record<EngineeringBranch, {
  careerPaths: CareerPathOption[];
  roadmap: RoadmapSemester[];
  technicalQuiz: QuizQuestion[];
  technicalInterviews: InterviewQ[];
  companies: CompanyRecruiter[];
}> = {
  CSE: {
    careerPaths: [
      {
        category: 'IT / Software',
        title: 'Full Stack / Software Development Engineer (SDE)',
        description: 'Design, develop, and scale robust web and cloud applications using modern frameworks.',
        keySkills: ['Data Structures & Algorithms', 'React / Node.js', 'System Design', 'SQL / NoSQL Databases'],
        outlook: 'High demand across product companies, SaaS startups, and global enterprises.',
      },
      {
        category: 'IT / Software',
        title: 'Cloud & DevOps Engineer',
        description: 'Automate CI/CD pipelines, manage cloud infrastructure (AWS/GCP/Azure), and ensure container security.',
        keySkills: ['Docker & Kubernetes', 'AWS / Azure', 'Linux / Bash', 'Terraform / CI/CD'],
        outlook: 'Exceptional growth as enterprises transition to cloud-native architectures.',
      },
      {
        category: 'Higher Studies (MTech / MS / MBA)',
        title: 'MS in Computer Science (AI/Systems)',
        description: 'Pursue advanced research in distributed systems, computer vision, or high-performance computing.',
        keySkills: ['Advanced Algorithms', 'Research Methodology', 'Linear Algebra', 'Paper Publication'],
        outlook: 'Ideal for specialized R&D roles and top-tier research labs.',
      },
      {
        category: 'Government / PSU',
        title: 'IT Officer / Scientist (ISRO / DRDO / NIC / Banks)',
        description: 'Build and secure critical digital infrastructure for national defense and public sector organizations.',
        keySkills: ['Computer Networks', 'Operating Systems', 'GATE CS Syllabus', 'Cybersecurity'],
        outlook: 'Stable career with prestigious government research and technical leadership.',
      },
    ],
    roadmap: [
      {
        semester: 1,
        title: 'Foundation & Programming Basics',
        goals: ['Master C/C++ or Python basics', 'Understand fundamental math & logic'],
        tasks: [
          { id: 'c1-1', text: 'Learn variables, loops, functions, and arrays in C/C++', category: 'Technical' },
          { id: 'c1-2', text: 'Solve 50+ basic problems on HackerRank / LeetCode', category: 'Coding/Aptitude' },
          { id: 'c1-3', text: 'Build a simple command-line utility project', category: 'Projects' },
        ],
      },
      {
        semester: 2,
        title: 'Object-Oriented Programming & Data Structures',
        goals: ['Master OOP principles', 'Learn basic linear data structures'],
        tasks: [
          { id: 'c2-1', text: 'Understand Classes, Inheritance, Polymorphism in C++ / Java', category: 'Technical' },
          { id: 'c2-2', text: 'Master Linked Lists, Stacks, and Queues', category: 'Coding/Aptitude' },
          { id: 'c2-3', text: 'Practice aptitude and logical reasoning weekly', category: 'Coding/Aptitude' },
        ],
      },
      {
        semester: 3,
        title: 'Advanced Data Structures & Algorithms',
        goals: ['Master Trees, Graphs, Sorting & Searching', 'Start competitive coding'],
        tasks: [
          { id: 'c3-1', text: 'Study Binary Trees, BST, AVL Trees, and Graph Traversals (BFS/DFS)', category: 'Coding/Aptitude' },
          { id: 'c3-2', text: 'Learn core CS subjects: Operating Systems and DBMS', category: 'Technical' },
          { id: 'c3-3', text: 'Build a mini web application using HTML/CSS/JS or Node.js', category: 'Projects' },
        ],
      },
      {
        semester: 4,
        title: 'Computer Networks & DBMS',
        goals: ['Deep dive into networking protocols & SQL databases', 'System design fundamentals'],
        tasks: [
          { id: 'c4-1', text: 'Master SQL queries, indexing, normalization, and ACID properties', category: 'Technical' },
          { id: 'c4-2', text: 'Learn OSI model, TCP/IP, HTTP, and DNS', category: 'Technical' },
          { id: 'c4-3', text: 'Participate in college hackathons or coding contests', category: 'Projects' },
        ],
      },
      {
        semester: 5,
        title: 'System Design & Full-Stack Development',
        goals: ['Learn scalable system architecture', 'Build major portfolio projects'],
        tasks: [
          { id: 'c5-1', text: 'Learn React, REST APIs, and database integration', category: 'Technical' },
          { id: 'c5-2', text: 'Study basic System Design (Load balancers, Caching, Microservices)', category: 'Technical' },
          { id: 'c5-3', text: 'Create a full-stack capstone project with authentication', category: 'Projects' },
        ],
      },
      {
        semester: 6,
        title: 'Internships & Advanced Interview Prep',
        goals: ['Secure summer internship', 'Intensive LeetCode medium/hard practice'],
        tasks: [
          { id: 'c6-1', text: 'Solve 200+ LeetCode problems covering Dynamic Programming and Graphs', category: 'Coding/Aptitude' },
          { id: 'c6-2', text: 'Revise core CS (OS, DBMS, CN, OOPs)', category: 'Technical' },
          { id: 'c6-3', text: 'Apply for summer software engineering internships', category: 'Soft Skills' },
        ],
      },
      {
        semester: 7,
        title: 'Campus Placements & Mock Interviews',
        goals: ['Crack dream company interviews', 'Refine resume & behavioral answers'],
        tasks: [
          { id: 'c7-1', text: 'Prepare STAR method answers for HR behavioral questions', category: 'Soft Skills' },
          { id: 'c7-2', text: 'Take 5+ mock technical interviews', category: 'Soft Skills' },
          { id: 'c7-3', text: 'Appear for campus placement drives and online assessments', category: 'Technical' },
        ],
      },
      {
        semester: 8,
        title: 'Final Project & Joining Prep',
        goals: ['Complete final year capstone project', 'Transition to industry professional'],
        tasks: [
          { id: 'c8-1', text: 'Finish final year major project defense', category: 'Projects' },
          { id: 'c8-2', text: 'Learn Git advanced workflows, Docker, and CI/CD basics', category: 'Technical' },
          { id: 'c8-3', text: 'Onboard smoothly into your full-time role', category: 'Soft Skills' },
        ],
      },
    ],
    technicalQuiz: [
      {
        id: 'cse-1',
        question: 'What is the worst-case time complexity of QuickSort?',
        options: ['O(N log N)', 'O(N)', 'O(N^2)', 'O(log N)'],
        correctAnswer: 2,
        explanation: 'QuickSort has a worst-case time complexity of O(N^2) when the pivot selection is consistently poor (e.g., already sorted array with first/last element as pivot).',
      },
      {
        id: 'cse-2',
        question: 'Which of the following is an ACID property in Database Management Systems?',
        options: ['Atomicity', 'Asynchronous', 'Agility', 'Automation'],
        correctAnswer: 0,
        explanation: 'ACID stands for Atomicity, Consistency, Isolation, and Durability.',
      },
      {
        id: 'cse-3',
        question: 'In object-oriented programming, achieving runtime polymorphism is typically done using:',
        options: ['Function overloading', 'Virtual functions / Method overriding', 'Template classes', 'Static methods'],
        correctAnswer: 1,
        explanation: 'Runtime polymorphism (dynamic binding) is implemented using virtual functions and method overriding in languages like C++ and Java.',
      },
    ],
    technicalInterviews: [
      {
        id: 'cse-int-1',
        question: 'Explain the difference between process and thread.',
        category: 'Technical',
        sampleAnswer: 'A process is an independent execution program with its own memory space and system resources. A thread is the smallest unit of execution within a process, sharing the same memory space and heap with other threads of that process.',
        tips: ['Mention context switching overhead', 'Discuss synchronization and shared memory'],
      },
      {
        id: 'cse-int-2',
        question: 'How do you handle a deadlock in a concurrent system?',
        category: 'Technical',
        sampleAnswer: 'Deadlocks can be handled by prevention (eliminating one of Coffman conditions), avoidance (Banker’s algorithm), detection and recovery (terminating processes or rolling back), or simply ignoring the problem if deadlocks are extremely rare (Ostrich algorithm).',
        tips: ['Name the 4 Coffman conditions', 'Explain mutual exclusion, hold and wait, no preemption, circular wait'],
      },
    ],
    companies: [
      {
        name: 'Google',
        tier: 'Tier 1 (Dream)',
        roles: ['Software Engineer', 'Site Reliability Engineer'],
        eligibility: '7.5 CGPA / 75% throughout, strong Data Structures & Algorithms',
        selectionRounds: ['Online Coding Assessment', '2-3 Technical Coding Rounds', 'System Design / Googleyness HR'],
        notes: 'Illustrative, please verify exact criteria on official careers page.',
      },
      {
        name: 'Microsoft',
        tier: 'Tier 1 (Dream)',
        roles: ['SDE', 'Cloud Developer'],
        eligibility: '7.0 CGPA and above',
        selectionRounds: ['Online Assessment', 'Technical Interview 1', 'Technical Interview 2 & Bar Raiser', 'HR Round'],
        notes: 'Illustrative, please verify exact criteria on official careers page.',
      },
      {
        name: 'TCS / Infosys / Wipro',
        tier: 'Tier 3 (Mass Recruiter)',
        roles: ['System Engineer', 'Digital Specialist Engineer'],
        eligibility: '6.0 CGPA / 60% and above with no active backlogs',
        selectionRounds: ['Aptitude & Coding Online Test', 'Technical Interview', 'HR Interview'],
        notes: 'Illustrative, please verify exact criteria on official careers page.',
      },
    ],
  },
  IT: {
    careerPaths: [
      {
        category: 'IT / Software',
        title: 'Information Systems / IT Consultant',
        description: 'Bridge business requirements with enterprise software solutions and cloud migrations.',
        keySkills: ['Enterprise Architecture', 'SQL', 'Agile / Scrum', 'Business Analysis'],
        outlook: 'High demand in IT consulting giants like Deloitte, Accenture, and PwC.',
      },
      {
        category: 'IT / Software',
        title: 'Cybersecurity Analyst',
        description: 'Protect enterprise networks, conduct penetration testing, and remediate security vulnerabilities.',
        keySkills: ['Network Security', 'Ethical Hacking', 'SIEM Tools', 'Cryptography'],
        outlook: 'Critical demand across all modern digital enterprises.',
      },
    ],
    roadmap: [
      {
        semester: 1,
        title: 'Programming Foundations & Logic',
        goals: ['Learn Java / Python fundamentals', 'Understand basic algorithms'],
        tasks: [
          { id: 'it-1-1', text: 'Learn core programming constructs', category: 'Technical' },
          { id: 'it-1-2', text: 'Practice logical aptitude questions', category: 'Coding/Aptitude' },
        ],
      },
      {
        semester: 3,
        title: 'Database Management & Web Technologies',
        goals: ['Master relational databases and web development basics'],
        tasks: [
          { id: 'it-3-1', text: 'Learn SQL and database design principles', category: 'Technical' },
          { id: 'it-3-2', text: 'Build dynamic web pages with JavaScript', category: 'Projects' },
        ],
      },
    ],
    technicalQuiz: [
      {
        id: 'it-q-1',
        question: 'Which of the following is a primary key constraint characteristic?',
        options: ['Allows duplicate values', 'Allows NULL values', 'Uniquely identifies each record and cannot be NULL', 'Can be multiple per table with duplicates'],
        correctAnswer: 2,
        explanation: 'A primary key must contain unique values and cannot contain NULL values.',
      },
    ],
    technicalInterviews: [
      {
        id: 'it-int-1',
        question: 'Explain the Client-Server architecture and HTTP request lifecycle.',
        category: 'Technical',
        sampleAnswer: 'The client sends an HTTP request to the server over TCP/IP. The server processes the request, interacts with the database if needed, and returns an HTTP response containing status codes, headers, and body payload.',
        tips: ['Mention status codes (200, 404, 500)', 'Explain DNS lookup and TCP handshake'],
      },
    ],
    companies: [
      {
        name: 'Accenture',
        tier: 'Tier 2 (Core / IT)',
        roles: ['Advanced Application Engineer', 'Associate Software Engineer'],
        eligibility: '6.5 CGPA and above',
        selectionRounds: ['Cognitive & Technical Assessment', 'Coding Round', 'Communication Test', 'Interview'],
        notes: 'Illustrative, please verify exact criteria on official careers page.',
      },
    ],
  },
  'AI & Data Science': {
    careerPaths: [
      {
        category: 'IT / Software',
        title: 'Machine Learning / AI Engineer',
        description: 'Design, train, and deploy deep learning models, LLMs, and intelligent automation systems.',
        keySkills: ['Python (PyTorch / TensorFlow)', 'Machine Learning Algorithms', 'Vector Databases', 'MLOps'],
        outlook: 'Booming industry demand across tech startups and enterprise AI labs.',
      },
      {
        category: 'IT / Software',
        title: 'Data Scientist / Analyst',
        description: 'Extract actionable insights from complex datasets using statistical modeling and data visualization.',
        keySkills: ['SQL & Pandas', 'Statistics & Probability', 'Tableau / PowerBI', 'Scikit-Learn'],
        outlook: 'Essential for data-driven decision making in finance, e-commerce, and healthcare.',
      },
    ],
    roadmap: [
      {
        semester: 1,
        title: 'Mathematics & Python Basics',
        goals: ['Linear algebra, Calculus, and Python programming'],
        tasks: [
          { id: 'ai-1-1', text: 'Master NumPy, Pandas, and Matplotlib', category: 'Technical' },
          { id: 'ai-1-2', text: 'Study matrices, eigenvalues, and gradients', category: 'Technical' },
        ],
      },
      {
        semester: 4,
        title: 'Machine Learning Foundations',
        goals: ['Understand supervised and unsupervised algorithms'],
        tasks: [
          { id: 'ai-4-1', text: 'Implement Linear Regression, Logistic Regression, and Decision Trees from scratch', category: 'Technical' },
          { id: 'ai-4-2', text: 'Build an end-to-end predictive modeling project', category: 'Projects' },
        ],
      },
    ],
    technicalQuiz: [
      {
        id: 'ai-q-1',
        question: 'Which evaluation metric is best suited for an imbalanced classification dataset?',
        options: ['Accuracy', 'Precision, Recall, and F1-Score', 'Mean Squared Error', 'Sum of Squared Errors'],
        correctAnswer: 1,
        explanation: 'Accuracy can be misleading on imbalanced data; Precision, Recall, and F1-Score give a true reflection of model performance.',
      },
    ],
    technicalInterviews: [
      {
        id: 'ai-int-1',
        question: 'Explain the bias-variance tradeoff in Machine Learning.',
        category: 'Technical',
        sampleAnswer: 'Bias is the error from erroneous assumptions in the learning algorithm (leading to underfitting). Variance is error from sensitivity to small fluctuations in the training set (leading to overfitting). Finding the right model complexity balances both.',
        tips: ['Give examples of high bias (linear model on complex data) and high variance (deep decision tree)', 'Discuss regularization techniques (L1/L2)'],
      },
    ],
    companies: [
      {
        name: 'OpenAI / Anthropic / Meta AI',
        tier: 'Tier 1 (Dream)',
        roles: ['AI Research Engineer', 'ML Systems Engineer'],
        eligibility: 'Top academic standing, strong publication or project record',
        selectionRounds: ['Research / Coding Assessment', 'Deep Technical Interviews', 'System Design'],
        notes: 'Illustrative, please verify exact criteria on official careers page.',
      },
    ],
  },
  ECE: {
    careerPaths: [
      {
        category: 'Core Engineering',
        title: 'VLSI Design / Embedded Systems Engineer',
        description: 'Design semiconductor chips, FPGA circuits, and firmware for IoT and consumer electronics.',
        keySkills: ['Verilog / VHDL', 'Digital Signal Processing', 'C / C++ Embedded', 'Microcontrollers (ARM / RISC-V)'],
        outlook: 'Strong demand with semiconductor manufacturing growth (Make in India / Global fabs).',
      },
      {
        category: 'IT / Software',
        title: 'Software Engineer / IoT Developer',
        description: 'Build embedded software and cloud integration for smart connected devices.',
        keySkills: ['Embedded C', 'MQTT / IoT Protocols', 'Python', 'RTOS'],
        outlook: 'Excellent opportunities combining hardware knowledge with software development.',
      },
    ],
    roadmap: [
      {
        semester: 1,
        title: 'Basic Electrical & Electronic Circuits',
        goals: ['Understand Ohm’s Law, Kirchoff’s laws, and diode circuits'],
        tasks: [
          { id: 'ece-1-1', text: 'Study semiconductor physics and PN junctions', category: 'Technical' },
          { id: 'ece-1-2', text: 'Learn basic circuit simulation tools (LTspice)', category: 'Projects' },
        ],
      },
      {
        semester: 4,
        title: 'Microprocessors & Digital Logic Design',
        goals: ['Master boolean algebra, flip-flops, and 8086/ARM architecture'],
        tasks: [
          { id: 'ece-4-1', text: 'Write assembly and embedded C programs for microcontroller kits', category: 'Technical' },
          { id: 'ece-4-2', text: 'Build an Arduino / Raspberry Pi IoT project', category: 'Projects' },
        ],
      },
    ],
    technicalQuiz: [
      {
        id: 'ece-q-1',
        question: 'What is the primary function of a Phase-Locked Loop (PLL)?',
        options: ['Amplifying audio signals', 'Generating an output signal whose phase is related to the phase of an input signal', 'Filtering high frequency noise', 'Regulating DC voltage'],
        correctAnswer: 1,
        explanation: 'A PLL is a control system that generates an output signal whose phase is related to the phase of an input signal, used for clock generation and frequency synthesis.',
      },
    ],
    technicalInterviews: [
      {
        id: 'ece-int-1',
        question: 'Explain the difference between synchronous and asynchronous reset in digital design.',
        category: 'Technical',
        sampleAnswer: 'Synchronous reset asserts or de-asserts state changes only on the active edge of the clock. Asynchronous reset responds immediately regardless of the clock edge, which can make it faster but susceptible to glitch propagation if not properly handled.',
        tips: ['Discuss metastability issues with asynchronous resets', 'Mention area and timing trade-offs'],
      },
    ],
    companies: [
      {
        name: 'Qualcomm / Intel / NVIDIA',
        tier: 'Tier 1 (Dream)',
        roles: ['VLSI Design Engineer', 'Embedded Software Engineer'],
        eligibility: '7.5 CGPA and above, strong grasp of Digital Electronics & Verilog',
        selectionRounds: ['Online Technical Test', 'Multiple Technical Rounds', 'Managerial & HR'],
        notes: 'Illustrative, please verify exact criteria on official careers page.',
      },
    ],
  },
  EE: {
    careerPaths: [
      {
        category: 'Core Engineering',
        title: 'Electrical Power Systems / Smart Grid Engineer',
        description: 'Design power generation, transmission substations, and renewable energy integration grids.',
        keySkills: ['Power Systems Analysis', 'MATLAB / Simulink', 'Electrical Machines', 'SCADA Systems'],
        outlook: 'High demand in power sector transition towards electric vehicles and renewable energy.',
      },
      {
        category: 'Government / PSU',
        title: 'Executive Trainee / Assistant Engineer (NTPC / PowerGrid / BHEL)',
        description: 'Build and manage national electrical transmission grids and heavy electrical equipment.',
        keySkills: ['GATE Electrical Syllabus', 'Circuit Theory', 'Electrical Machines', 'Power Electronics'],
        outlook: 'Prestigious PSU career with excellent job security and benefits.',
      },
    ],
    roadmap: [
      {
        semester: 2,
        title: 'Network Analysis & Electromagnetic Fields',
        goals: ['Master AC/DC circuit analysis and Maxwell equations'],
        tasks: [
          { id: 'ee-2-1', text: 'Solve complex mesh and nodal analysis problems', category: 'Technical' },
          { id: 'ee-2-2', text: 'Understand transformers and DC machines principles', category: 'Technical' },
        ],
      },
    ],
    technicalQuiz: [
      {
        id: 'ee-q-1',
        question: 'Why are transformers rated in kVA or MVA instead of kW?',
        options: ['Copper losses depend on voltage', 'Total transformer loss depends on load current and voltage, independent of power factor', 'Iron losses depend on frequency', 'Easier to calculate'],
        correctAnswer: 1,
        explanation: 'Copper losses depend on current (I^2*R) and iron losses depend on voltage (V^2). Since the manufacturer does not know the load power factor (cos phi), the rating is given in apparent power (kVA/MVA).',
      },
    ],
    technicalInterviews: [
      {
        id: 'ee-int-1',
        question: 'Explain why a synchronous motor is not self-starting.',
        category: 'Technical',
        sampleAnswer: 'In a synchronous motor, the stator produces a rotating magnetic field at synchronous speed, while the rotor has a steady poles magnetic field. Due to inertia, the rotor cannot immediately lock into the fast-rotating stator field from standstill, resulting in zero average torque.',
        tips: ['Mention damper windings or pony motors used for starting'],
      },
    ],
    companies: [
      {
        name: 'PowerGrid / NTPC / ABB',
        tier: 'Tier 1 (Dream)',
        roles: ['Electrical Engineer', 'Substation Design Engineer'],
        eligibility: 'First class BTech degree, valid GATE score for PSUs',
        selectionRounds: ['GATE Score / Written Test', 'Group Discussion', 'Personal Interview'],
        notes: 'Illustrative, please verify exact criteria on official careers page.',
      },
    ],
  },
  Mechanical: {
    careerPaths: [
      {
        category: 'Core Engineering',
        title: 'Design Engineer / CAE Analyst',
        description: 'Design mechanical components, run finite element analysis (FEA), and perform computational fluid dynamics (CFD).',
        keySkills: ['SolidWorks / CATIA', 'ANSYS / Abaqus', 'GD&T', 'Strength of Materials'],
        outlook: 'Core demand in automotive, aerospace, heavy machinery, and manufacturing industries.',
      },
      {
        category: 'Government / PSU',
        title: 'Mechanical Engineer (ISRO / IOCL / ONGC / DRDO)',
        description: 'Design rocket engines, oil drilling machinery, and defense systems.',
        keySkills: ['GATE Mechanical Syllabus', 'Thermodynamics', 'Fluid Mechanics', 'Theory of Machines'],
        outlook: 'Highly respected government engineering positions.',
      },
    ],
    roadmap: [
      {
        semester: 2,
        title: 'Engineering Mechanics & Thermodynamics',
        goals: ['Master force systems, laws of thermodynamics, and fluid statics'],
        tasks: [
          { id: 'mech-2-1', text: 'Solve equilibrium and friction problems', category: 'Technical' },
          { id: 'mech-2-2', text: 'Learn CAD software (AutoCAD / SolidWorks basics)', category: 'Projects' },
        ],
      },
    ],
    technicalQuiz: [
      {
        id: 'mech-q-1',
        question: 'Which thermodynamic cycle is the ideal cycle for spark-ignition (petrol) engines?',
        options: ['Carnot cycle', 'Diesel cycle', 'Otto cycle', 'Brayton cycle'],
        correctAnswer: 2,
        explanation: 'The Otto cycle is the ideal thermodynamic cycle that approximates the functioning of a typical spark-ignition piston engine.',
      },
    ],
    technicalInterviews: [
      {
        id: 'mech-int-1',
        question: 'What is the difference between stress and pressure?',
        category: 'Technical',
        sampleAnswer: 'Pressure is a scalar compressive force acting uniformly on a fluid surface. Stress is a tensor quantity defined as internal restoring force per unit area within a solid material subjected to external loads.',
        tips: ['Mention units (Pascals for both, but directional nature differs)', 'Discuss normal vs shear stress'],
      },
    ],
    companies: [
      {
        name: 'Tata Motors / Larsen & Toubro (L&T) / Mahindra',
        tier: 'Tier 2 (Core / IT)',
        roles: ['Graduate Engineer Trainee (GET)', 'Design Engineer'],
        eligibility: '6.5 CGPA and above, strong core fundamentals',
        selectionRounds: ['Online Technical Test', 'Technical Interview', 'HR Interview'],
        notes: 'Illustrative, please verify exact criteria on official careers page.',
      },
    ],
  },
  'Mechatronics/Robotics': {
    careerPaths: [
      {
        category: 'Core Engineering',
        title: 'Robotics Automation Engineer',
        description: 'Program industrial robotic arms, AGVs, and computer vision inspection systems for automated manufacturing.',
        keySkills: ['ROS (Robot Operating System)', 'Python / C++', 'Kinematics & Dynamics', 'PLC Programming'],
        outlook: 'Rapid growth in warehouse automation, manufacturing, and autonomous systems.',
      },
    ],
    roadmap: [
      {
        semester: 3,
        title: 'Sensors, Actuators & Control Systems',
        goals: ['Learn PID controllers, DC/Stepper motors, and sensor interfacing'],
        tasks: [
          { id: 'robot-3-1', text: 'Build a line-following or obstacle-avoiding robot', category: 'Projects' },
          { id: 'robot-3-2', text: 'Learn MATLAB Control System Toolbox', category: 'Technical' },
        ],
      },
    ],
    technicalQuiz: [
      {
        id: 'robot-q-1',
        question: 'What does ROS stand for in robotics?',
        options: ['Robot Operating System', 'Robotic Open Source', 'Remote Operated Servo', 'Robust Automation Software'],
        correctAnswer: 0,
        explanation: 'ROS stands for Robot Operating System, a flexible framework for writing robot software.',
      },
    ],
    technicalInterviews: [
      {
        id: 'robot-int-1',
        question: 'Explain Forward Kinematics vs Inverse Kinematics.',
        category: 'Technical',
        sampleAnswer: 'Forward kinematics uses the joint angle values to compute the end-effector position and orientation in Cartesian space. Inverse kinematics calculates the required joint angles to reach a desired end-effector target position.',
        tips: ['Mention multiple solutions or singularities in IK'],
      },
    ],
    companies: [
      {
        name: 'FANUC / KUKA / Boston Dynamics Partners',
        tier: 'Tier 1 (Dream)',
        roles: ['Robotics Software Engineer', 'Automation Application Engineer'],
        eligibility: 'Strong portfolio in ROS / embedded robotics',
        selectionRounds: ['Coding & ROS Assessment', 'Technical Interview', 'Practical Lab Demo'],
        notes: 'Illustrative, please verify exact criteria on official careers page.',
      },
    ],
  },
  Civil: {
    careerPaths: [
      {
        category: 'Core Engineering',
        title: 'Structural / Geotechnical Engineer',
        description: 'Design skyscrapers, bridges, dams, and foundations adhering to safety codes and seismic standards.',
        keySkills: ['STAAD.Pro / AutoCAD', 'ETABS', 'Strength of Materials', 'Geotechnical Testing'],
        outlook: 'Steady demand in infrastructure development and urban real estate.',
      },
      {
        category: 'Government / PSU',
        title: 'Assistant Executive Engineer (NHAI / CPWD / IRSE)',
        description: 'Supervise national highway, railway, and public infrastructure construction.',
        keySkills: ['GATE Civil Syllabus', 'Surveying', 'Project Management', 'Concrete Technology'],
        outlook: 'Highly prestigious civil service and PSU careers.',
      },
    ],
    roadmap: [
      {
        semester: 2,
        title: 'Surveying & Building Materials',
        goals: ['Master levelling, theodolite surveying, and concrete mix design'],
        tasks: [
          { id: 'civ-2-1', text: 'Learn AutoCAD for civil drafting', category: 'Technical' },
          { id: 'civ-2-2', text: 'Study properties of cement, aggregates, and steel reinforcement', category: 'Technical' },
        ],
      },
    ],
    technicalQuiz: [
      {
        id: 'civ-q-1',
        question: 'What is the standard curing period for ordinary Portland cement concrete?',
        options: ['3 days', '7 days', '28 days', '90 days'],
        correctAnswer: 2,
        explanation: '28 days is the standard duration in which concrete achieves approximately 99% of its target characteristic compressive strength.',
      },
    ],
    technicalInterviews: [
      {
        id: 'civ-int-1',
        question: 'What is the difference between one-way slab and two-way slab?',
        category: 'Technical',
        sampleAnswer: 'A one-way slab bends primarily in one direction and has a ratio of longer span to shorter span greater than or equal to 2. A two-way slab bends in both directions with the span ratio less than 2.',
        tips: ['Discuss reinforcement placement in both slab types'],
      },
    ],
    companies: [
      {
        name: 'L&T Construction / Shapoorji Pallonji / NCC',
        tier: 'Tier 2 (Core / IT)',
        roles: ['Graduate Engineer Trainee - Civil', 'Site Engineer'],
        eligibility: '6.5 CGPA and above',
        selectionRounds: ['Aptitude Test', 'Technical Interview', 'HR Interview'],
        notes: 'Illustrative, please verify exact criteria on official careers page.',
      },
    ],
  },
  Chemical: {
    careerPaths: [
      {
        category: 'Core Engineering',
        title: 'Process Design / Chemical Plant Engineer',
        description: 'Design chemical manufacturing plants, optimize distillation columns, and ensure process safety.',
        keySkills: ['Aspen Plus / Aspen HYSYS', 'Fluid Flow & Heat Transfer', 'Chemical Reaction Engineering', 'P&ID Diagrams'],
        outlook: 'Strong hiring in petro-chemicals, pharmaceuticals, and specialty chemical industries.',
      },
    ],
    roadmap: [
      {
        semester: 3,
        title: 'Fluid Mechanics & Chemical Process Principles',
        goals: ['Material and energy balances, fluid transport phenomena'],
        tasks: [
          { id: 'chem-3-1', text: 'Master conservation laws for mass and energy', category: 'Technical' },
          { id: 'chem-3-2', text: 'Learn process simulation software basics', category: 'Projects' },
        ],
      },
    ],
    technicalQuiz: [
      {
        id: 'chem-q-1',
        question: 'What dimensionless number represents the ratio of inertial forces to viscous forces in fluid flow?',
        options: ['Nusselt Number', 'Prandtl Number', 'Reynolds Number', 'Sherwood Number'],
        correctAnswer: 2,
        explanation: 'Reynolds number (Re) determines whether fluid flow is laminar or turbulent.',
      },
    ],
    technicalInterviews: [
      {
        id: 'chem-int-1',
        question: 'Explain the concept of reflux ratio in fractional distillation.',
        category: 'Technical',
        sampleAnswer: 'Reflux ratio is the ratio of liquid returned to the top of the distillation column (reflux) to the liquid product withdrawn as distillate. Higher reflux requires fewer stages but higher reboiler duty.',
        tips: ['Mention minimum reflux ratio and total reflux'],
      },
    ],
    companies: [
      {
        name: 'Reliance Industries / IOCL / Schlumberger',
        tier: 'Tier 1 (Dream)',
        roles: ['Process Engineer', 'Operations Engineer'],
        eligibility: '7.0 CGPA and above',
        selectionRounds: ['Technical Test', 'Group Discussion', 'Personal Interview'],
        notes: 'Illustrative, please verify exact criteria on official careers page.',
      },
    ],
  },
  Biotechnology: {
    careerPaths: [
      {
        category: 'Core Engineering',
        title: 'Bioprocess Engineer / R&D Scientist',
        description: 'Develop fermentation processes, vaccine production pipelines, and genetic engineering workflows.',
        keySkills: ['Bioreactor Design', 'Recombinant DNA Technology', 'Chromatography', 'Bioinformatics (Python / R)'],
        outlook: 'Booming sector in pharma, genomics, and agricultural biotech.',
      },
    ],
    roadmap: [
      {
        semester: 3,
        title: 'Biochemistry & Microbiology',
        goals: ['Understand enzyme kinetics, cell culture, and metabolic pathways'],
        tasks: [
          { id: 'bio-3-1', text: 'Study Michaelis-Menten enzyme kinetics', category: 'Technical' },
          { id: 'bio-3-2', text: 'Learn sequence alignment and basic bioinformatics tools', category: 'Projects' },
        ],
      },
    ],
    technicalQuiz: [
      {
        id: 'bio-q-1',
        question: 'Which technique is primarily used to amplify specific DNA segments?',
        options: ['Western Blotting', 'Polymerase Chain Reaction (PCR)', 'Flow Cytometry', 'Southern Blotting'],
        correctAnswer: 1,
        explanation: 'PCR (Polymerase Chain Reaction) is a laboratory technique used to make multiple copies of a segment of DNA.',
      },
    ],
    technicalInterviews: [
      {
        id: 'bio-int-1',
        question: 'Explain downstream processing in bioprocess engineering.',
        category: 'Technical',
        sampleAnswer: 'Downstream processing refers to the recovery and purification of biosynthetic products (like monoclonal antibodies or recombinant proteins) from fermentation broth through filtration, centrifugation, and chromatography.',
        tips: ['Discuss purity vs yield trade-offs'],
      },
    ],
    companies: [
      {
        name: 'Biocon / Dr. Reddy’s / Serum Institute of India',
        tier: 'Tier 2 (Core / IT)',
        roles: ['Bioprocess Scientist', 'Quality Control Analyst'],
        eligibility: 'First class BTech in Biotech / Biochemical Engineering',
        selectionRounds: ['Written Assessment', 'Technical Interview', 'HR'],
        notes: 'Illustrative, please verify exact criteria on official careers page.',
      },
    ],
  },
  Aerospace: {
    careerPaths: [
      {
        category: 'Core Engineering',
        title: 'Aerodynamicist / Propulsion Engineer',
        description: 'Design aircraft wings, spacecraft thrusters, and hypersonic flight vehicles using CFD.',
        keySkills: ['ANSYS Fluent', 'Compressible Flow', 'Orbital Mechanics', 'CAD / CATIA'],
        outlook: 'Growing commercial space sector and aerospace defense manufacturing.',
      },
    ],
    roadmap: [
      {
        semester: 3,
        title: 'Aerodynamics & Gas Dynamics',
        goals: ['Master airfoil theory, shock waves, and Navier-Stokes equations'],
        tasks: [
          { id: 'aero-3-1', text: 'Simulate flow over an airfoil using CFD tools', category: 'Projects' },
          { id: 'aero-3-2', text: 'Study supersonic nozzle flows', category: 'Technical' },
        ],
      },
    ],
    technicalQuiz: [
      {
        id: 'aero-q-1',
        question: 'What happens to the pressure of a compressible fluid when it flows through a convergent-divergent nozzle to supersonic speeds?',
        options: ['Pressure increases continuously', 'Pressure decreases continuously', 'Pressure first decreases then increases', 'Pressure remains constant'],
        correctAnswer: 1,
        explanation: 'In a supersonic nozzle (de Laval nozzle), pressure drops steadily from inlet to exit as velocity increases to supersonic.',
      },
    ],
    technicalInterviews: [
      {
        id: 'aero-int-1',
        question: 'Explain lift generation on an airfoil.',
        category: 'Technical',
        sampleAnswer: 'Lift is generated by the pressure difference between the upper and lower surfaces of an airfoil, resulting from accelerated airflow over the curved upper surface (Bernoulli’s principle and circulation/Kutta-Joukowski theorem).',
        tips: ['Mention angle of attack and stall conditions'],
      },
    ],
    companies: [
      {
        name: 'ISRO / HAL / SpaceX / Boeing Suppliers',
        tier: 'Tier 1 (Dream)',
        roles: ['Aerospace Design Engineer', 'Flight Dynamics Engineer'],
        eligibility: '7.5 CGPA and above, strong GATE or project portfolio',
        selectionRounds: ['Written Test / GATE', 'Technical Interviews', 'Medical & HR'],
        notes: 'Illustrative, please verify exact criteria on official careers page.',
      },
    ],
  },
  Automobile: {
    careerPaths: [
      {
        category: 'Core Engineering',
        title: 'EV Powertrain / Vehicle Dynamics Engineer',
        description: 'Design electric vehicle battery management systems, electric motors, and vehicle suspension kinematics.',
        keySkills: ['MATLAB / Simulink', 'Battery Management Systems (BMS)', 'CAN Bus', 'Vehicle Dynamics'],
        outlook: 'Massive EV transition across global automotive industries.',
      },
    ],
    roadmap: [
      {
        semester: 3,
        title: 'Automotive Engines & Transmission Systems',
        goals: ['Understand IC engines, gearboxes, and braking systems'],
        tasks: [
          { id: 'auto-3-1', text: 'Learn electric vehicle powertrain modeling in MATLAB', category: 'Projects' },
          { id: 'auto-3-2', text: 'Study battery chemistry and thermal management', category: 'Technical' },
        ],
      },
    ],
    technicalQuiz: [
      {
        id: 'auto-q-1',
        question: 'What is regenerative braking in Electric Vehicles?',
        options: ['Using friction brakes to stop faster', 'Converting kinetic energy back into electrical energy to recharge the battery during deceleration', 'Cooling the brakes with water', 'Disconnecting the motor from wheels'],
        correctAnswer: 1,
        explanation: 'Regenerative braking reverses the electric motor mode to act as a generator, slowing the vehicle and feeding energy back into the battery pack.',
      },
    ],
    technicalInterviews: [
      {
        id: 'auto-int-1',
        question: 'What are the main components of an Electric Vehicle powertrain?',
        category: 'Technical',
        sampleAnswer: 'An EV powertrain consists of the traction battery pack, inverter (converting DC to AC), electric motor, onboard charger, and transmission/gear reducer.',
        tips: ['Discuss inverter efficiency and thermal management'],
      },
    ],
    companies: [
      {
        name: 'Tata Motors EV / Ather Energy / Mahindra Electric / Bosch',
        tier: 'Tier 1 (Dream)',
        roles: ['EV Systems Engineer', 'Powertrain Calibration Engineer'],
        eligibility: '7.0 CGPA and above',
        selectionRounds: ['Online Test', 'Technical Interview', 'HR Interview'],
        notes: 'Illustrative, please verify exact criteria on official careers page.',
      },
    ],
  },
  Other: {
    careerPaths: [
      {
        category: 'IT / Software',
        title: 'Software Engineer / Business Analyst',
        description: 'Leverage cross-disciplinary analytical skills for software development and data consulting.',
        keySkills: ['Problem Solving', 'Python / SQL', 'Communication', 'Agile Methodologies'],
        outlook: 'Open pathways across IT services and multidisciplinary engineering firms.',
      },
    ],
    roadmap: [
      {
        semester: 1,
        title: 'Foundational Skills & Core Logic',
        goals: ['Build strong analytical and programming basics'],
        tasks: [
          { id: 'oth-1-1', text: 'Learn foundational coding in Python or C++', category: 'Technical' },
          { id: 'oth-1-2', text: 'Practice aptitude and English verbal reasoning', category: 'Coding/Aptitude' },
        ],
      },
    ],
    technicalQuiz: [
      {
        id: 'oth-q-1',
        question: 'Which problem-solving approach breaks a complex problem down into simpler independent sub-problems?',
        options: ['Greedy Algorithm', 'Dynamic Programming / Divide and Conquer', 'Brute Force', 'Linear Search'],
        correctAnswer: 1,
        explanation: 'Divide and conquer breaks problems down into smaller sub-problems, solves them independently, and combines their solutions.',
      },
    ],
    technicalInterviews: [
      {
        id: 'oth-int-1',
        question: 'How do you approach a complex problem you have never seen before?',
        category: 'Behavioral',
        sampleAnswer: 'I first clarify constraints and requirements, break the problem into smaller manageable milestones, propose a brute-force solution to validate logic, and then optimize time and space complexity iteratively.',
        tips: ['Show structured thinking', 'Communicate clearly with the interviewer'],
      },
    ],
    companies: [
      {
        name: 'Deloitte / Infosys / Cognizant',
        tier: 'Tier 2 (Core / IT)',
        roles: ['Analyst', 'Software Engineer'],
        eligibility: '6.0 CGPA and above',
        selectionRounds: ['Aptitude & Verbal Test', 'Technical Round', 'HR Interview'],
        notes: 'Illustrative, please verify exact criteria on official careers page.',
      },
    ],
  },
};
