/* ============================================================
   SkillBridge AI — Comprehensive Platform Data
   ============================================================ */
(function () {
  window.SkillBridge = window.SkillBridge || {};

  const CAREERS = [
    {
      id: 'ai-ml',
      title: 'Artificial Intelligence & Machine Learning',
      shortTitle: 'AI & ML',
      category: 'AI & Data',
      icon: 'brain',
      gradient: 'linear-gradient(135deg, #5b21b6 0%, #8b5cf6 100%)',
      demand: 'High Growth',
      beginnerFriendly: 'Moderate',
      description: 'Design intelligent systems that learn from data, power language assistants, recognize patterns, and automate smart decision-making across industries.',
      skills: ['Python', 'Statistics', 'NumPy & Pandas', 'Scikit-learn', 'Deep Learning', 'Prompt Engineering'],
      recommendations: [
        'Master Python fundamentals and problem solving first',
        'Build intuition in linear algebra, probability & statistics',
        'Train your first regression & classification models with Scikit-learn'
      ],
      overview: 'AI & ML engineers turn raw datasets into predictive and generative applications. Beginners typically start with classical machine learning and Python notebooks before exploring neural networks, NLP, and LLM-powered apps.',
      dayInLife: [
        'Cleaning, exploring, and engineering features from messy datasets',
        'Training, evaluating, and comparing models using precision/recall or RMSE',
        'Wrapping models into clean APIs or interactive web prototypes',
        'Reading documentation and testing bias, fairness, and edge cases'
      ],
      roles: ['Junior ML Engineer', 'AI Intern', 'Applied NLP Trainee', 'Junior AI Product Developer'],
      roadmapId: 'ai-ml',
      starterProjects: ['ai-chatbot', 'ml-predictor', 'analytics-dashboard']
    },
    {
      id: 'web-dev',
      title: 'Web Development',
      shortTitle: 'Web Dev',
      category: 'Engineering',
      icon: 'code',
      gradient: 'linear-gradient(135deg, #1d4ed8 0%, #7c3aed 100%)',
      demand: 'Evergreen Demand',
      beginnerFriendly: 'Very Friendly',
      description: 'Build responsive, fast, and interactive websites and full-stack web applications that millions of users interact with every day.',
      skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React / Vue', 'REST APIs', 'Git & GitHub'],
      recommendations: [
        'Start by crafting semantic HTML layouts and Flexbox/Grid CSS',
        'Practice DOM manipulation, events, and async fetch in JavaScript',
        'Deploy 2–3 responsive projects publicly on GitHub Pages or Netlify'
      ],
      overview: 'Web development offers the fastest visual feedback loop for beginners. You can move from designing accessible interfaces (frontend) to building APIs and databases (backend) as a full-stack developer.',
      dayInLife: [
        'Translating UI designs into accessible, mobile-friendly components',
        'Connecting frontend views to REST APIs and handling loading/error states',
        'Debugging layout responsiveness and optimizing page load speed',
        'Reviewing pull requests and collaborating via Git workflows'
      ],
      roles: ['Frontend Developer Intern', 'Junior Web Developer', 'Full-Stack Trainee', 'UI Engineer'],
      roadmapId: 'web-dev',
      starterProjects: ['portfolio', 'weather-app', 'sms']
    },
    {
      id: 'data-science',
      title: 'Data Science',
      shortTitle: 'Data Science',
      category: 'AI & Data',
      icon: 'barChart',
      gradient: 'linear-gradient(135deg, #0e7490 0%, #6d28d9 100%)',
      demand: 'Strong Demand',
      beginnerFriendly: 'Friendly',
      description: 'Transform complex datasets into clear visual stories, actionable business insights, and data-backed strategies using analytics and modeling.',
      skills: ['SQL', 'Python (Pandas)', 'Data Visualization', 'Statistics', 'Excel / BI Tools', 'Storytelling'],
      recommendations: [
        'Learn SQL SELECT, JOIN, GROUP BY, and window functions early',
        'Clean and chart public datasets using Pandas & Matplotlib',
        'Practice summarizing findings in crisp 1-page visual dashboards'
      ],
      overview: 'Data scientists bridge technical analysis and business judgment. Whether forecasting demand or diagnosing why users churn, clear communication and rigorous data hygiene are superpowers.',
      dayInLife: [
        'Querying relational databases to assemble analysis-ready tables',
        'Running exploratory data analysis to spot trends and anomalies',
        'Building interactive charts and KPI dashboards for stakeholders',
        'Running A/B tests and presenting plain-language recommendations'
      ],
      roles: ['Data Analyst Intern', 'Junior Data Scientist', 'BI Analytics Trainee', 'Product Analytics Intern'],
      roadmapId: 'data-science',
      starterProjects: ['analytics-dashboard', 'ml-predictor', 'sms']
    },
    {
      id: 'cybersecurity',
      title: 'Cybersecurity',
      shortTitle: 'Cybersecurity',
      category: 'Security & Cloud',
      icon: 'shield',
      gradient: 'linear-gradient(135deg, #0f172a 0%, #6d28d9 100%)',
      demand: 'Critical Need',
      beginnerFriendly: 'Moderate',
      description: 'Protect networks, software, and user data by identifying vulnerabilities, hardening systems, and responding proactively to digital threats.',
      skills: ['Networking (TCP/IP)', 'Linux CLI', 'OWASP Top 10', 'Python Scripting', 'Cryptography Basics', 'Log Analysis'],
      recommendations: [
        'Understand how HTTP, DNS, IP addresses, and firewalls work',
        'Practice Linux command line basics in a safe local environment',
        'Explore ethical beginner labs on TryHackMe or OverTheWire'
      ],
      overview: 'Cybersecurity professionals think like defenders and ethical problem-solvers. Strong fundamentals in networking, operating systems, and secure coding unlock rewarding defensive and app-security roles.',
      dayInLife: [
        'Monitoring security alerts, access logs, and unusual traffic patterns',
        'Auditing web apps for common issues like XSS or weak auth checks',
        'Writing small automation scripts to parse logs and verify configs',
        'Documenting remediation steps clearly for engineering teams'
      ],
      roles: ['SOC Analyst Intern', 'Security Engineering Trainee', 'AppSec Intern', 'IT Security Assistant'],
      roadmapId: 'cybersecurity',
      starterProjects: ['password-audit', 'sms', 'cloud-api']
    },
    {
      id: 'software-eng',
      title: 'Software Engineering',
      shortTitle: 'Software Eng',
      category: 'Engineering',
      icon: 'terminal',
      gradient: 'linear-gradient(135deg, #1e2f61 0%, #5b21b6 100%)',
      demand: 'Broadest Path',
      beginnerFriendly: 'Friendly',
      description: 'Architect, write, test, and maintain reliable software products using strong programming fundamentals, data structures, and engineering discipline.',
      skills: ['Python / Java / C++', 'DSA', 'SQL & Databases', 'OOP & Design', 'Unit Testing', 'Git'],
      recommendations: [
        'Pick one core language (Python recommended) and code daily',
        'Master arrays, hash maps, stacks, queues, trees, and Big-O',
        'Build CRUD apps with database connectivity and clean error handling'
      ],
      overview: 'Software engineering is the foundational discipline behind every tech product. Combining clean coding habits, database design, automated testing, and DSA opens doors to internships across startups and global enterprises.',
      dayInLife: [
        'Breaking product requirements into small, testable coding tasks',
        'Writing clean, maintainable business logic and database queries',
        'Writing unit tests and fixing edge-case bugs reported by QA',
        'Documenting APIs and improving performance of key workflows'
      ],
      roles: ['Software Engineer Intern', 'Python Developer Trainee', 'Backend Developer Intern', 'QA Automation Intern'],
      roadmapId: 'python-dev',
      starterProjects: ['sms', 'ai-chatbot', 'cloud-api']
    },
    {
      id: 'cloud-computing',
      title: 'Cloud Computing',
      shortTitle: 'Cloud',
      category: 'Security & Cloud',
      icon: 'cloud',
      gradient: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)',
      demand: 'Rapid Growth',
      beginnerFriendly: 'Moderate',
      description: 'Deploy, automate, and scale modern applications in the cloud using containers, CI/CD pipelines, and resilient distributed infrastructure.',
      skills: ['Linux & Bash', 'Docker', 'AWS / Azure / GCP', 'Git & CI/CD', 'Networking Basics', 'APIs'],
      recommendations: [
        'Learn Linux shell navigation, permissions, and process management',
        'Containerize a small Python or Node API with Docker locally',
        'Deploy a static site and serverless function using free tiers'
      ],
      overview: 'Cloud & DevOps engineers make software reliable, fast, and globally available. Even knowing foundational cloud deployment and Docker dramatically boosts any student developer’s resume.',
      dayInLife: [
        'Building Docker images and configuring environment variables safely',
        'Automating build & test checks through GitHub Actions CI/CD',
        'Monitoring uptime, latency metrics, and cloud cost budgets',
        'Writing clear deployment docs and infrastructure-as-code templates'
      ],
      roles: ['Cloud Support Intern', 'DevOps Trainee', 'Site Reliability Intern', 'Junior Platform Engineer'],
      roadmapId: 'cloud-computing',
      starterProjects: ['cloud-api', 'weather-app', 'sms']
    }
  ];

  // Transparent Rule-Based Assessment Questions (Demo Engine)
  const ASSESSMENT_QUESTIONS = [
    {
      id: 'interest',
      category: '1 • Core Interests',
      question: 'Which kind of digital challenge excites you the most?',
      options: [
        { id: 'smart', title: 'Teaching computers to learn & predict', sub: 'Chatbots, recommendations, vision, and smart automation.', weights: { 'ai-ml': 4, 'data-science': 2 } },
        { id: 'visual', title: 'Crafting interactive apps & websites', sub: 'Design sleek screens people click, tap, and love using.', weights: { 'web-dev': 4, 'software-eng': 2 } },
        { id: 'insights', title: 'Finding hidden stories inside data', sub: 'Charts, trends, dashboards, and evidence-backed answers.', weights: { 'data-science': 4, 'ai-ml': 1 } },
        { id: 'protect', title: 'Defending systems & finding weaknesses', sub: 'Ethical hacking, encryption, privacy, and network defense.', weights: { 'cybersecurity': 4, 'cloud-computing': 1 } },
        { id: 'systems', title: 'Building reliable backend software', sub: 'Clean architecture, algorithms, databases, and core logic.', weights: { 'software-eng': 4, 'cloud-computing': 2 } },
        { id: 'scale', title: 'Deploying & scaling apps globally', sub: 'Containers, automation pipelines, and cloud infrastructure.', weights: { 'cloud-computing': 4, 'software-eng': 1 } }
      ]
    },
    {
      id: 'subject',
      category: '2 • Preferred Subjects',
      question: 'Which college or school subject do you enjoy most?',
      options: [
        { id: 'math', title: 'Mathematics, Probability & Statistics', sub: 'Enjoy equations, distributions, and logical proofs.', weights: { 'ai-ml': 3, 'data-science': 3 } },
        { id: 'programming', title: 'Programming & Problem Solving', sub: 'Enjoy writing structured code, loops, and algorithms.', weights: { 'software-eng': 4, 'ai-ml': 1, 'web-dev': 1 } },
        { id: 'design', title: 'Design, Creativity & Communication', sub: 'Enjoy layout, storytelling, typography, and UX flow.', weights: { 'web-dev': 4, 'data-science': 1 } },
        { id: 'networks', title: 'Computer Networks & Operating Systems', sub: 'Curious how servers, packets, Linux, and security work.', weights: { 'cybersecurity': 3, 'cloud-computing': 3 } }
      ]
    },
    {
      id: 'knowledge',
      category: '3 • Current Technical Knowledge',
      question: 'How would you honestly describe your coding experience today?',
      options: [
        { id: 'zero', title: 'Brand New Beginner', sub: 'Little to no coding yet — looking for a clear starting path.', weights: { 'web-dev': 2, 'data-science': 2, 'software-eng': 2 } },
        { id: 'basics', title: 'Know Basics (HTML/CSS or Python)', sub: 'Written small scripts, basic pages, or classroom exercises.', weights: { 'web-dev': 2, 'software-eng': 2, 'data-science': 1 } },
        { id: 'intermediate', title: 'Comfortable Building Mini-Projects', sub: 'Familiar with Git, SQL/APIs, or solving DSA problems.', weights: { 'ai-ml': 2, 'cloud-computing': 2, 'software-eng': 2 } },
        { id: 'systems-exp', title: 'Tinkered with Linux / Networking / Security', sub: 'Comfortable with terminals, configs, or debugging systems.', weights: { 'cybersecurity': 3, 'cloud-computing': 3 } }
      ]
    },
    {
      id: 'learning',
      category: '4 • Learning Preferences',
      question: 'How do you learn new technical concepts fastest?',
      options: [
        { id: 'see', title: 'Instant Visual Feedback', sub: 'Change code, refresh the screen, and immediately see results.', weights: { 'web-dev': 4, 'data-science': 1 } },
        { id: 'experiments', title: 'Notebooks, Experiments & Datasets', sub: 'Explore data step-by-step and compare accuracy charts.', weights: { 'ai-ml': 3, 'data-science': 3 } },
        { id: 'challenges', title: 'Puzzles, Labs & Hands-on Drills', sub: 'Solve algorithmic problems or capture-the-flag style labs.', weights: { 'software-eng': 3, 'cybersecurity': 3 } },
        { id: 'automate', title: 'Config, Deploy & Automate', sub: 'Connect tools together and watch pipelines run automatically.', weights: { 'cloud-computing': 4, 'software-eng': 1 } }
      ]
    },
    {
      id: 'goal',
      category: '5 • Career Goals',
      question: 'Which outcome best matches your 2–3 year career goal?',
      options: [
        { id: 'ai-builder', title: 'Create AI-powered products & tools', sub: 'Work on LLMs, ML models, or intelligent assistants.', weights: { 'ai-ml': 4, 'software-eng': 1 } },
        { id: 'product-dev', title: 'Launch web products & freelance or join startups', sub: 'Ship full-stack features users interact with daily.', weights: { 'web-dev': 4, 'software-eng': 2 } },
        { id: 'analyst', title: 'Guide strategy through data & analytics', sub: 'Turn raw metrics into clear executive decisions.', weights: { 'data-science': 4 } },
        { id: 'defender', title: 'Keep companies & users safe from attacks', sub: 'Specialize in security audits, defense, or app hardening.', weights: { 'cybersecurity': 4 } },
        { id: 'swe', title: 'Crack software engineer internships at top firms', sub: 'Master core programming, databases, and DSA.', weights: { 'software-eng': 4, 'cloud-computing': 1 } },
        { id: 'cloud-arch', title: 'Run resilient cloud & DevOps platforms', sub: 'Build CI/CD, containers, and scalable infrastructure.', weights: { 'cloud-computing': 4 } }
      ]
    },
    {
      id: 'projectStyle',
      category: '6 • Favorite Project Type',
      question: 'Pick the portfolio project you would love to build this weekend:',
      options: [
        { id: 'chatbot', title: 'An intelligent study chatbot', sub: 'Answers syllabus questions using NLP or retrieval.', weights: { 'ai-ml': 4, 'software-eng': 1 } },
        { id: 'portfolio', title: 'An interactive portfolio website', sub: 'Custom animations, dark mode, and crisp typography.', weights: { 'web-dev': 4 } },
        { id: 'dashboard', title: 'A movie or sports analytics dashboard', sub: 'Interactive charts revealing surprising statistics.', weights: { 'data-science': 4 } },
        { id: 'scanner', title: 'A password audit & security checker', sub: 'Flags weak patterns and teaches safer habits.', weights: { 'cybersecurity': 4, 'web-dev': 1 } },
        { id: 'crud', title: 'A student & grade management system', sub: 'Full database CRUD with search, validation, and reports.', weights: { 'software-eng': 4, 'data-science': 1 } },
        { id: 'docker', title: 'A Dockerized API deployed to the cloud', sub: 'Health checks, automated tests, and live endpoints.', weights: { 'cloud-computing': 4, 'software-eng': 1 } }
      ]
    },
    {
      id: 'workStyle',
      category: '7 • Collaboration Style',
      question: 'Which work environment feels most energizing to you?',
      options: [
        { id: 'product', title: 'Fast-moving product & design teams', sub: 'Iterating closely with designers and end users.', weights: { 'web-dev': 3, 'software-eng': 2 } },
        { id: 'research', title: 'R&D and experimentation labs', sub: 'Testing hypotheses, reading papers, and prototyping.', weights: { 'ai-ml': 4, 'data-science': 2 } },
        { id: 'business', title: 'Cross-functional strategy meetings', sub: 'Explaining insights clearly to non-technical leaders.', weights: { 'data-science': 3, 'cybersecurity': 1 } },
        { id: 'ops', title: 'High-reliability engineering & defense ops', sub: 'Monitoring systems, preventing outages & incidents.', weights: { 'cloud-computing': 3, 'cybersecurity': 3 } }
      ]
    },
    {
      id: 'pace',
      category: '8 • Weekly Study Commitment',
      question: 'How many hours per week can you realistically dedicate?',
      options: [
        { id: 'light', title: '4–6 hours / week', sub: 'Steady pace alongside full college coursework.', hours: 5, weights: {} },
        { id: 'steady', title: '8–12 hours / week', sub: 'Balanced habit for strong internship readiness.', hours: 10, weights: {} },
        { id: 'focused', title: '15–20 hours / week', sub: 'Accelerated track with frequent weekend projects.', hours: 17, weights: {} },
        { id: 'sprint', title: '20+ hours / week', sub: 'Semester break or intensive portfolio sprint.', hours: 24, weights: {} }
      ]
    }
  ];

  // 7 Core Skills (Skill Development Hub)
  const SKILLS = [
    {
      id: 'python',
      title: 'Python Programming',
      category: 'Programming',
      difficulty: 'Beginner',
      hours: '35 hrs',
      icon: 'terminal',
      description: 'The most versatile starter language for software development, automation, scripting, data analytics, and artificial intelligence.',
      topics: ['Variables & Types', 'Functions & Modules', 'OOP Basics', 'File & JSON Handling', 'Virtual Envs'],
      resources: [
        { label: 'Official Python Tutorial (python.org)', url: 'https://docs.python.org/3/tutorial/', type: 'Docs' },
        { label: 'Harvard CS50P — Intro to Python', url: 'https://cs50.harvard.edu/python/', type: 'Course' },
        { label: 'Automate the Boring Stuff with Python', url: 'https://automatetheboringstuff.com/', type: 'Book' }
      ]
    },
    {
      id: 'sql',
      title: 'SQL and Database Management',
      category: 'Data & Backend',
      difficulty: 'Beginner',
      hours: '25 hrs',
      icon: 'database',
      description: 'Learn to store, query, join, and design relational databases reliably — an essential skill across nearly every tech internship.',
      topics: ['SELECT & Filtering', 'JOINs & Subqueries', 'GROUP BY & Aggregates', 'Normalization', 'Indexes'],
      resources: [
        { label: 'SQLBolt — Interactive SQL Lessons', url: 'https://sqlbolt.com/', type: 'Interactive' },
        { label: 'PostgreSQL Official Tutorial', url: 'https://www.postgresql.org/docs/current/tutorial.html', type: 'Docs' },
        { label: 'Mode SQL Tutorial (Analytics Focus)', url: 'https://mode.com/sql-tutorial/', type: 'Guide' }
      ]
    },
    {
      id: 'dsa',
      title: 'Data Structures and Algorithms',
      category: 'Computer Science',
      difficulty: 'Intermediate',
      hours: '60 hrs',
      icon: 'layers',
      description: 'Build strong algorithmic thinking and time/space complexity habits to write efficient code and succeed in technical interviews.',
      topics: ['Arrays & Hash Maps', 'Stacks & Queues', 'Trees & Graphs', 'Sorting & Searching', 'Big-O Analysis'],
      resources: [
        { label: 'NeetCode 150 Roadmap', url: 'https://neetcode.io/roadmap', type: 'Practice' },
        { label: 'VisuAlgo — Visual Algorithms', url: 'https://visualgo.net/', type: 'Visualizer' },
        { label: 'MIT 6.006 OpenCourseWare', url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/', type: 'Course' }
      ]
    },
    {
      id: 'web',
      title: 'HTML, CSS and JavaScript',
      category: 'Web & UI',
      difficulty: 'Beginner',
      hours: '45 hrs',
      icon: 'code',
      description: 'The core trio of the modern web. Craft accessible layouts, responsive designs, and dynamic client-side web applications.',
      topics: ['Semantic HTML5', 'Flexbox & CSS Grid', 'Responsive Design', 'ES6+ JavaScript', 'DOM & Fetch API'],
      resources: [
        { label: 'MDN Web Docs — Learn Web Dev', url: 'https://developer.mozilla.org/en-US/docs/Learn', type: 'Docs' },
        { label: 'JavaScript.info Modern Tutorial', url: 'https://javascript.info/', type: 'Guide' },
        { label: 'freeCodeCamp Responsive Web Design', url: 'https://www.freecodecamp.org/learn/', type: 'Interactive' }
      ]
    },
    {
      id: 'ai',
      title: 'Artificial Intelligence',
      category: 'AI & Data',
      difficulty: 'Intermediate',
      hours: '40 hrs',
      icon: 'sparkles',
      description: 'Understand core AI principles including search, reasoning, natural language processing, generative AI, and responsible deployment.',
      topics: ['AI Foundations', 'Search & Logic', 'NLP Basics', 'LLM Prompting & RAG', 'AI Ethics & Safety'],
      resources: [
        { label: 'Elements of AI (University of Helsinki)', url: 'https://www.elementsofai.com/', type: 'Course' },
        { label: 'DeepLearning.AI Short Courses', url: 'https://www.deeplearning.ai/short-courses/', type: 'Course' },
        { label: 'Google Machine Learning Crash Course', url: 'https://developers.google.com/machine-learning/crash-course', type: 'Guide' }
      ]
    },
    {
      id: 'ml',
      title: 'Machine Learning',
      category: 'AI & Data',
      difficulty: 'Advanced',
      hours: '55 hrs',
      icon: 'cpu',
      description: 'Train, tune, validate, and evaluate supervised and unsupervised predictive models using real-world tabular, image, and text datasets.',
      topics: ['Regression & Classification', 'Train/Test Splits', 'Feature Engineering', 'Overfitting & Tuning', 'Scikit-learn'],
      resources: [
        { label: 'Kaggle Learn — Intro to ML', url: 'https://www.kaggle.com/learn/intro-to-machine-learning', type: 'Interactive' },
        { label: 'Scikit-learn User Guide', url: 'https://scikit-learn.org/stable/user_guide.html', type: 'Docs' },
        { label: 'fast.ai Practical Deep Learning', url: 'https://course.fast.ai/', type: 'Course' }
      ]
    },
    {
      id: 'analytics',
      title: 'Data Analytics',
      category: 'AI & Data',
      difficulty: 'Beginner',
      hours: '30 hrs',
      icon: 'barChart',
      description: 'Clean raw spreadsheets and datasets, identify patterns with descriptive statistics, and present crisp dashboards that guide decisions.',
      topics: ['Data Cleaning', 'Pandas DataFrames', 'Exploratory Analysis', 'Charts & Storytelling', 'KPI Metrics'],
      resources: [
        { label: 'Kaggle Learn — Pandas Course', url: 'https://www.kaggle.com/learn/pandas', type: 'Interactive' },
        { label: 'Matplotlib Official Tutorials', url: 'https://matplotlib.org/stable/tutorials/index.html', type: 'Docs' },
        { label: 'Storytelling with Data Blog', url: 'https://www.storytellingwithdata.com/blog', type: 'Guide' }
      ]
    }
  ];

  // Structured Learning Roadmaps (including exact requested Python Developer Roadmap!)
  const ROADMAPS = [
    {
      id: 'python-dev',
      title: 'Python Developer Roadmap',
      careerId: 'software-eng',
      duration: '14–18 weeks',
      level: 'Beginner Friendly',
      summary: 'A step-by-step path from zero coding experience to building database-backed Python applications and a standout student portfolio.',
      steps: [
        {
          id: 'py-1',
          title: 'Programming Fundamentals',
          duration: '2 weeks',
          milestone: 'Write a clean CLI tip & GPA calculator',
          description: 'Build strong computational thinking: variables, control flow, problem decomposition, and debugging habits.',
          subtasks: [
            'Understand variables, data types, operators, and input/output',
            'Practice if/elif/else branching and loops',
            'Learn to read error tracebacks and debug systematically',
            'Set up VS Code and Git basics on your machine'
          ]
        },
        {
          id: 'py-2',
          title: 'Python Basics',
          duration: '3 weeks',
          milestone: 'Automate a file organizer or CSV summary script',
          description: 'Gain fluency with Python syntax, functions, modules, error handling, and clean PEP 8 style.',
          subtasks: [
            'Write reusable functions with parameters and return values',
            'Work with lists, tuples, dictionaries, and sets',
            'Read/write text, CSV, and JSON files safely',
            'Use try/except handling and create a virtual environment'
          ]
        },
        {
          id: 'py-3',
          title: 'Data Structures',
          duration: '3 weeks',
          milestone: 'Solve 25+ beginner-to-medium algorithmic exercises',
          description: 'Master core data structures and algorithmic patterns required for writing fast code and passing interviews.',
          subtasks: [
            'Understand Big-O time and space complexity intuitively',
            'Master hash maps, sets, stacks, and queues in Python',
            'Practice binary search, recursion, and two-pointer patterns',
            'Explore object-oriented programming (classes & inheritance)'
          ]
        },
        {
          id: 'py-4',
          title: 'Database Connectivity',
          duration: '2 weeks',
          milestone: 'Build a SQLite-backed CRUD contact or task manager',
          description: 'Connect Python applications to relational databases safely using parameterized SQL queries.',
          subtasks: [
            'Learn CREATE, INSERT, SELECT, UPDATE, DELETE and JOIN queries',
            'Connect Python to SQLite/PostgreSQL cleanly',
            'Prevent SQL injection with parameterized queries',
            'Design normalized two-table schemas with foreign keys'
          ]
        },
        {
          id: 'py-5',
          title: 'Practical Projects',
          duration: '3–4 weeks',
          milestone: 'Ship 2 complete end-to-end Python apps on GitHub',
          description: 'Apply everything together by building real projects with documentation, tests, and user-friendly interfaces.',
          subtasks: [
            'Build the Student Management System with SQL persistence',
            'Build a rule-based or API-powered AI Chatbot prototype',
            'Write basic unit tests with pytest for core logic',
            'Add clear README instructions, screenshots & demo GIF'
          ]
        },
        {
          id: 'py-6',
          title: 'Portfolio Development',
          duration: '2 weeks',
          milestone: 'Publish portfolio, polished resume & 5 sample outreach notes',
          description: 'Package your technical growth so recruiters and internship mentors immediately understand your impact.',
          subtasks: [
            'Organize pinned GitHub repositories with clean commit history',
            'Build and deploy your Personal Portfolio Website',
            'Generate an ATS-friendly resume using the Resume Builder',
            'Practice 10 core Python & SQL interview questions'
          ]
        }
      ]
    },
    {
      id: 'ai-ml',
      title: 'AI & Machine Learning Roadmap',
      careerId: 'ai-ml',
      duration: '18–22 weeks',
      level: 'Intermediate',
      summary: 'Progress from Python and math intuition to supervised ML models, NLP fundamentals, and interactive AI web prototypes.',
      steps: [
        { id: 'ai-1', title: 'Python & Math Intuition', duration: '4 weeks', milestone: 'Complete exploratory notebook on a public dataset', description: 'Vectors, matrices, probability, and comfortable Python notebook workflows.', subtasks: ['Learn NumPy arrays & vectorized operations', 'Review mean, variance, probability & Bayes rule', 'Master Jupyter/Colab notebook basics'] },
        { id: 'ai-2', title: 'Data Wrangling & Visualization', duration: '3 weeks', milestone: 'Publish clean EDA report with 5 insights', description: 'Clean missing values, detect outliers, and tell visual stories.', subtasks: ['Use Pandas for filtering, groupby & merging', 'Plot distributions and correlations in Matplotlib', 'Handle missing data and categorical encoding'] },
        { id: 'ai-3', title: 'Core Machine Learning', duration: '4 weeks', milestone: 'Train & evaluate 3 models on Kaggle data', description: 'Regression, classification, cross-validation, and overfitting control.', subtasks: ['Build linear/logistic regression in Scikit-learn', 'Compare decision trees & random forests', 'Evaluate precision, recall, F1 & RMSE properly'] },
        { id: 'ai-4', title: 'NLP & Generative AI Foundations', duration: '4 weeks', milestone: 'Build a retrieval-aware FAQ AI Chatbot', description: 'Text preprocessing, embeddings, prompt engineering, and evaluation.', subtasks: ['Understand tokenization & text similarity', 'Design structured, reliable system prompts', 'Test hallucinations, edge cases & safety guardrails'] },
        { id: 'ai-5', title: 'AI Portfolio & Deployment', duration: '3 weeks', milestone: 'Demo live ML Prediction Model & clean README', description: 'Wrap models in interactive interfaces and document assumptions transparently.', subtasks: ['Document dataset source & model limitations', 'Build clean input form for real-time predictions', 'Summarize impact bullets in your resume'] }
      ]
    },
    {
      id: 'web-dev',
      title: 'Web Development Roadmap',
      careerId: 'web-dev',
      duration: '14–16 weeks',
      level: 'Beginner Friendly',
      summary: 'Go from writing your first HTML tag to building responsive, API-connected frontend and full-stack web apps.',
      steps: [
        { id: 'wd-1', title: 'Semantic HTML5 & Accessibility', duration: '2 weeks', milestone: 'Build a multi-section semantic page', description: 'Structure pages cleanly for browsers, screen readers, and SEO.', subtasks: ['Use header, nav, main, section, article, footer', 'Build accessible forms with labels & validation', 'Audit keyboard focus and color contrast'] },
        { id: 'wd-2', title: 'Modern CSS, Flexbox & Grid', duration: '3 weeks', milestone: 'Clone a modern SaaS landing layout responsively', description: 'Master responsive layouts, typography scales, variables, and subtle motion.', subtasks: ['Build layouts with Flexbox & CSS Grid', 'Use custom properties (CSS variables)', 'Test breakpoints at 375px, 768px & 1280px'] },
        { id: 'wd-3', title: 'JavaScript & DOM Mastery', duration: '4 weeks', milestone: 'Create an interactive task board with localStorage', description: 'ES6+, event delegation, state updates, and asynchronous data flows.', subtasks: ['Master arrays, objects, destructuring & modules', 'Handle events, forms & localStorage persistence', 'Fetch JSON APIs using async/await & error handling'] },
        { id: 'wd-4', title: 'Frameworks & Full-Stack Basics', duration: '3 weeks', milestone: 'Build Weather App or API-backed mini SPA', description: 'Component-driven architecture, routing basics, and backend REST APIs.', subtasks: ['Learn reusable component design principles', 'Understand HTTP methods & status codes', 'Store secrets safely outside frontend code'] },
        { id: 'wd-5', title: 'Deploy & Showcase Portfolio', duration: '2 weeks', milestone: 'Ship live portfolio + 3 deployed demos', description: 'Polish visual craft, speed, README docs, and live deployment links.', subtasks: ['Deploy projects to GitHub Pages / Netlify / Vercel', 'Check Lighthouse mobile performance basics', 'Add live demo links to resume & LinkedIn'] }
      ]
    },
    {
      id: 'data-science',
      title: 'Data Science Roadmap',
      careerId: 'data-science',
      duration: '14–16 weeks',
      level: 'Beginner Friendly',
      summary: 'Learn SQL, Python analytics, statistics, and storytelling dashboards that turn raw data into decisions.',
      steps: [
        { id: 'ds-1', title: 'SQL & Relational Data', duration: '3 weeks', milestone: 'Answer 20 business questions on a sample DB', description: 'Master querying, joins, aggregations, and data integrity.', subtasks: ['SELECT, WHERE, ORDER BY, LIMIT', 'INNER/LEFT JOINs and GROUP BY HAVING', 'Common Table Expressions (CTEs)'] },
        { id: 'ds-2', title: 'Python & Pandas Analytics', duration: '3 weeks', milestone: 'Clean a messy CSV dataset end-to-end', description: 'Reshape, filter, aggregate, and verify data quality programmatically.', subtasks: ['Load CSV/JSON and inspect data types', 'Impute or drop missing/duplicate rows thoughtfully', 'Create summary pivot tables & KPI metrics'] },
        { id: 'ds-3', title: 'Statistics & Hypothesis Testing', duration: '3 weeks', milestone: 'Document a mini A/B test evaluation', description: 'Reason accurately about variance, confidence intervals, and correlation vs causation.', subtasks: ['Compute distributions, percentiles & outliers', 'Understand p-values and practical significance', 'Avoid misleading chart scales and sampling bias'] },
        { id: 'ds-4', title: 'Dashboards & Data Storytelling', duration: '3 weeks', milestone: 'Publish Data Analytics Dashboard project', description: 'Pick the right chart type and design executive-ready visual summaries.', subtasks: ['Design clear KPI cards and trend charts', 'Annotate key insights directly on visuals', 'Write a 3-bullet executive takeaway summary'] },
        { id: 'ds-5', title: 'Predictive Modeling Basics', duration: '2 weeks', milestone: 'Add a baseline forecast to your capstone', description: 'Extend analytics with simple regression or classification models.', subtasks: ['Split train/test datasets properly', 'Interpret feature importance honestly', 'Package project case study for internships'] }
      ]
    },
    {
      id: 'cybersecurity',
      title: 'Cybersecurity Roadmap',
      careerId: 'cybersecurity',
      duration: '16–20 weeks',
      level: 'Intermediate',
      summary: 'Build rock-solid networking, Linux, defensive security, and web app auditing skills ethically and safely.',
      steps: [
        { id: 'cs-1', title: 'Computer Networking Basics', duration: '3 weeks', milestone: 'Trace an HTTP/HTTPS request end-to-end', description: 'Understand IP, DNS, TCP/UDP, ports, HTTP headers, and TLS.', subtasks: ['Review OSI & TCP/IP layered models', 'Inspect HTTP status codes & cookies in DevTools', 'Understand firewalls, NAT, and VPN basics'] },
        { id: 'cs-2', title: 'Linux & Scripting Fundamentals', duration: '3 weeks', milestone: 'Write a log-parsing script in Bash or Python', description: 'Work fluently in the command line and automate routine checks.', subtasks: ['Master file permissions, users & ssh basics', 'Inspect running processes and network sockets', 'Parse log lines with grep/Python regex'] },
        { id: 'cs-3', title: 'Web & App Security (OWASP)', duration: '4 weeks', milestone: 'Audit a demo app for input & auth weaknesses', description: 'Learn defensive coding against XSS, SQL injection, CSRF, and broken auth.', subtasks: ['Study OWASP Top 10 categories', 'Understand password hashing (bcrypt/Argon2)', 'Practice safe input validation & escaping'] },
        { id: 'cs-4', title: 'Monitoring & Defensive Practice', duration: '4 weeks', milestone: 'Complete 5 beginner ethical labs', description: 'Read incident logs, recognize anomalies, and document findings cleanly.', subtasks: ['Practice safe legal sandbox labs (TryHackMe)', 'Write a sample incident response checklist', 'Build the Password Strength & Audit Tool project'] }
      ]
    },
    {
      id: 'cloud-computing',
      title: 'Cloud Computing Roadmap',
      careerId: 'cloud-computing',
      duration: '14–16 weeks',
      level: 'Intermediate',
      summary: 'Learn Linux, containers, CI/CD automation, and cloud-native deployment fundamentals for modern engineering teams.',
      steps: [
        { id: 'cl-1', title: 'Linux, Git & Shell Fluency', duration: '3 weeks', milestone: 'Automate environment setup with a Bash script', description: 'Navigate servers comfortably, manage services, and collaborate via Git.', subtasks: ['Use Git branches, PRs & merge conflict resolution', 'Practice Linux systemd, logs & env vars', 'Understand SSH keys securely'] },
        { id: 'cl-2', title: 'Containers with Docker', duration: '3 weeks', milestone: 'Containerize a REST API with multi-stage Dockerfile', description: 'Package apps consistently so they run identically everywhere.', subtasks: ['Write a minimal Dockerfile & .dockerignore', 'Expose ports and pass env vars safely', 'Connect API + database via Docker Compose'] },
        { id: 'cl-3', title: 'Cloud Core Services', duration: '4 weeks', milestone: 'Map a 3-tier app architecture diagram', description: 'Compute, object storage, managed DBs, IAM least-privilege & cost awareness.', subtasks: ['Compare VMs, containers & serverless functions', 'Configure least-privilege IAM concepts', 'Set billing alerts on any free-tier account'] },
        { id: 'cl-4', title: 'CI/CD & Observability', duration: '4 weeks', milestone: 'Add automated test + lint GitHub Actions pipeline', description: 'Ship safely with automated checks, health endpoints, and structured logs.', subtasks: ['Create a GitHub Actions workflow YAML', 'Add /health endpoint and basic logging', 'Document deployment runbook clearly'] }
      ]
    }
  ];

  // Practical Projects Hub (All 6 requested + 2 bonus)
  const PROJECTS = [
    {
      id: 'ai-chatbot',
      title: 'AI Chatbot',
      visual: 'chatbot',
      careerId: 'ai-ml',
      difficulty: 'Intermediate',
      duration: '10–14 hrs',
      technologies: ['Python', 'NLP', 'FastAPI', 'HTML/CSS'],
      description: 'Build a friendly campus/study assistant chatbot that answers FAQs using keyword/intent matching first, with an optional upgrade path to a live LLM API.',
      architecture: [
        'Create a structured JSON knowledge base of student FAQs & intents',
        'Build a Python TF-IDF / cosine-similarity matcher (works offline, zero cost)',
        'Expose a clean /chat REST endpoint with input length validation',
        'Design a responsive chat bubble UI with typing indicators & quick prompts'
      ],
      deliverables: ['Clean GitHub repo with sample FAQ dataset', 'Working web chat interface', 'Fallback message for out-of-scope questions', 'README explaining rule-based vs live LLM mode'],
      resumeBullet: 'Built an interactive AI study chatbot using Python and TF-IDF intent matching with a responsive web UI, handling 40+ academic FAQs with transparent fallback logic.'
    },
    {
      id: 'portfolio',
      title: 'Personal Portfolio Website',
      visual: 'portfolio',
      careerId: 'web-dev',
      difficulty: 'Beginner',
      duration: '6–8 hrs',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
      description: 'Design and publish your own responsive developer portfolio showcasing your bio, skills, featured projects, resume link, and validated contact form.',
      architecture: [
        'Sketch clean mobile-first layout sections (Hero, About, Projects, Contact)',
        'Use CSS custom properties for consistent spacing, colors & dark/light feel',
        'Add interactive project filters & modal previews in vanilla JavaScript',
        'Deploy live with GitHub Pages and test on phone & desktop screens'
      ],
      deliverables: ['Live deployed URL', 'Mobile-responsive layout (375px–1440px)', 'Accessible navigation & contrast check', 'Custom OpenGraph preview meta tags'],
      resumeBullet: 'Designed and deployed a responsive personal portfolio website using semantic HTML5, CSS Grid, and ES6 JavaScript, achieving fast load times across mobile and desktop.'
    },
    {
      id: 'sms',
      title: 'Student Management System',
      visual: 'sms',
      careerId: 'software-eng',
      difficulty: 'Beginner',
      duration: '12–16 hrs',
      technologies: ['Python', 'SQLite', 'SQL', 'OOP'],
      description: 'Develop a complete CRUD application to manage student records, attendance, courses, and grade summaries with validation and CSV export.',
      architecture: [
        'Design normalized SQLite tables: students, courses, enrollments',
        'Implement parameterized SQL queries for Add, View, Update, Delete & Search',
        'Validate emails, roll numbers, and score bounds cleanly',
        'Add a summary report generator exporting grades to CSV'
      ],
      deliverables: ['Normalized schema diagram', 'Full CRUD workflow with error handling', 'Unit tests for GPA & validation helpers', 'Sample seed dataset (no real student PII)'],
      resumeBullet: 'Engineered a Student Management System in Python and SQLite with normalized relational tables, parameterized CRUD operations, input validation, and CSV grade reporting.'
    },
    {
      id: 'weather-app',
      title: 'Weather Application',
      visual: 'weather',
      careerId: 'web-dev',
      difficulty: 'Beginner',
      duration: '5–7 hrs',
      technologies: ['JavaScript', 'REST API', 'CSS Grid', 'LocalStorage'],
      description: 'Build a sleek weather dashboard that fetches current conditions and 5-day forecasts by city, with saved favorite cities and °C/°F unit toggling.',
      architecture: [
        'Use async/await fetch to query a public weather API (e.g., Open-Meteo)',
        'Handle loading spinners, unknown cities, and offline errors gracefully',
        'Save user favorite cities and temperature unit preference in localStorage',
        'Render crisp weather icons and dynamic cards responsive to screen width'
      ],
      deliverables: ['City search with instant validation', 'Current + 5-day forecast view', 'Celsius/Fahrenheit toggle', 'Offline & error-state handling'],
      resumeBullet: 'Created a responsive Weather Application using JavaScript async/await and REST APIs featuring 5-day forecasts, unit conversion, saved cities, and graceful error handling.'
    },
    {
      id: 'analytics-dashboard',
      title: 'Data Analytics Dashboard',
      visual: 'analytics',
      careerId: 'data-science',
      difficulty: 'Intermediate',
      duration: '10–14 hrs',
      technologies: ['Python', 'Pandas', 'SQL', 'Data Viz'],
      description: 'Transform a real public dataset (e.g., retail sales, placement trends, or movie ratings) into an interactive KPI dashboard with clear business takeaways.',
      architecture: [
        'Audit and clean missing values, duplicate rows, and date formats in Pandas',
        'Compute meaningful KPIs (growth %, top categories, seasonal patterns)',
        'Build filterable bar, line, and donut visualizations with clear labels',
        'Write a crisp 1-page insights summary highlighting 3 actionable recommendations'
      ],
      deliverables: ['Cleaned CSV & documented notebook', 'Interactive KPI dashboard view', 'Before/after data cleaning log', 'Executive summary of top findings'],
      resumeBullet: 'Analyzed 10K+ public records using Python, Pandas, and SQL to build an interactive KPI dashboard uncovering seasonal trends and data quality improvements.'
    },
    {
      id: 'ml-predictor',
      title: 'Machine Learning Prediction Model',
      visual: 'ml',
      careerId: 'ai-ml',
      difficulty: 'Advanced',
      duration: '14–18 hrs',
      technologies: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib'],
      description: 'Train, cross-validate, and compare regression or classification models (e.g., housing price or student churn) with honest metrics and feature explainability.',
      architecture: [
        'Perform exploratory data analysis and prevent target leakage upfront',
        'Build a Scikit-learn Pipeline combining preprocessing & baseline model',
        'Compare Linear/Logistic Regression, Decision Tree, and Random Forest',
        'Evaluate with CV metrics, confusion matrix/residuals & feature importance'
      ],
      deliverables: ['Reproducible training notebook', 'Model comparison table with metrics', 'Feature importance chart', 'Documented limitations & bias check'],
      resumeBullet: 'Built and evaluated an end-to-end Scikit-learn prediction pipeline comparing 3 algorithms via cross-validation, documenting feature importance and error analysis.'
    },
    {
      id: 'password-audit',
      title: 'Password Strength & Audit Tool',
      visual: 'security',
      careerId: 'cybersecurity',
      difficulty: 'Beginner',
      duration: '6–8 hrs',
      technologies: ['JavaScript', 'Security', 'Entropy', 'HTML/CSS'],
      description: 'Create a privacy-first browser tool that estimates password entropy, detects weak patterns locally (zero data sent), and suggests safer passphrases.',
      architecture: [
        'Calculate Shannon/character-pool entropy completely client-side',
        'Flag dictionary words, repeated sequences, and common year patterns',
        'Generate cryptographically random passphrases via Web Crypto API',
        'Include educational explanations of hashing vs plaintext storage'
      ],
      deliverables: ['100% client-side privacy guarantee', 'Real-time entropy strength meter', 'Web Crypto passphrase generator', 'Short OWASP auth best-practices guide'],
      resumeBullet: 'Developed a client-side Password Strength & Audit Tool using Web Crypto API and entropy checks to educate users on weak patterns without transmitting credentials.'
    },
    {
      id: 'cloud-api',
      title: 'Dockerized Cloud API Starter',
      visual: 'cloud',
      careerId: 'cloud-computing',
      difficulty: 'Intermediate',
      duration: '8–12 hrs',
      technologies: ['Docker', 'Python', 'FastAPI', 'GitHub Actions'],
      description: 'Package a lightweight REST API inside a minimal Docker container with a /health endpoint, automated tests, and a CI workflow file ready for cloud deploy.',
      architecture: [
        'Build a clean FastAPI service with automatic OpenAPI /docs',
        'Write a slim Dockerfile using non-root user and .dockerignore',
        'Add pytest checks verifying core routes and error responses',
        'Configure GitHub Actions to run tests and validate Docker build on push'
      ],
      deliverables: ['Slim reproducible Dockerfile', 'Automated CI test workflow', 'Health check & structured logging', 'One-command local startup README'],
      resumeBullet: 'Containerized a FastAPI microservice with Docker (non-root image) and automated pytest + build verification through GitHub Actions CI/CD.'
    }
  ];

  // Sample Internship Opportunities (Explicitly Demo Listings)
  const SAMPLE_INTERNSHIPS = [
    {
      id: 'int-1',
      role: 'Python Developer Intern',
      org: 'Northstar EduTech Labs (Sample Org)',
      track: 'Software Engineering',
      type: 'Remote • 12 Weeks',
      level: 'Beginner–Intermediate',
      stipend: 'Illustrative Demo Listing',
      skills: ['Python', 'SQL', 'Git'],
      summary: 'Sample opportunity illustrating what entry-level backend internships ask for: building small API features, writing unit tests, and querying PostgreSQL/SQLite.'
    },
    {
      id: 'int-2',
      role: 'Frontend Web Development Intern',
      org: 'Canvasly Studio (Sample Org)',
      track: 'Web Development',
      type: 'Hybrid • 8 Weeks',
      level: 'Beginner Friendly',
      stipend: 'Illustrative Demo Listing',
      skills: ['HTML/CSS', 'JavaScript', 'Responsive UI'],
      summary: 'Sample role focused on turning Figma layouts into accessible components, fixing mobile bugs, and integrating REST endpoints.'
    },
    {
      id: 'int-3',
      role: 'Data Analytics Intern',
      org: 'PulseMetrics Retail (Sample Org)',
      track: 'Data Science',
      type: 'Remote • 10 Weeks',
      level: 'Beginner–Intermediate',
      stipend: 'Illustrative Demo Listing',
      skills: ['SQL', 'Pandas', 'Dashboards'],
      summary: 'Sample role cleaning weekly sales tables, validating KPIs, and building crisp visual summaries for product managers.'
    },
    {
      id: 'int-4',
      role: 'AI / Applied ML Intern',
      org: 'Lumina Research Collective (Sample Org)',
      track: 'AI & ML',
      type: 'Remote • 12 Weeks',
      level: 'Intermediate',
      stipend: 'Illustrative Demo Listing',
      skills: ['Python', 'Scikit-learn', 'NLP'],
      summary: 'Sample internship experimenting with classification baselines, evaluating prompt accuracy, and documenting dataset quality checks.'
    },
    {
      id: 'int-5',
      role: 'Cybersecurity Analyst Intern',
      org: 'SentinelGrid Systems (Sample Org)',
      track: 'Cybersecurity',
      type: 'On-site / Hybrid • 12 Weeks',
      level: 'Intermediate',
      stipend: 'Illustrative Demo Listing',
      skills: ['Networking', 'Linux', 'OWASP'],
      summary: 'Sample defensive security track assisting with alert triage documentation, vulnerability checklists, and log parsing scripts.'
    },
    {
      id: 'int-6',
      role: 'Cloud & DevOps Trainee',
      org: 'Skyline Compute (Sample Org)',
      track: 'Cloud Computing',
      type: 'Remote • 10 Weeks',
      level: 'Intermediate',
      stipend: 'Illustrative Demo Listing',
      skills: ['Docker', 'Linux', 'CI/CD'],
      summary: 'Sample platform role containerizing sample services, improving CI build speed, and writing clear deployment runbooks.'
    }
  ];

  // Technical & Behavioral Interview Q&A
  const INTERVIEW_QA = [
    { id: 'qa-1', track: 'Python', q: 'What is the difference between a list and a tuple in Python?', a: 'A list is mutable (you can add, remove, or change elements after creation) and uses square brackets []. A tuple is immutable (cannot be modified in place), uses parentheses (), is slightly lighter in memory, and can serve as a dictionary key if all its elements are hashable.' },
    { id: 'qa-2', track: 'SQL', q: 'Explain the difference between INNER JOIN and LEFT JOIN.', a: 'INNER JOIN returns only rows where matching keys exist in both tables. LEFT JOIN returns all rows from the left table, along with matching rows from the right table — inserting NULL where no match exists. Use LEFT JOIN when you must not lose unmatched records (e.g., students who haven’t enrolled in a course yet).' },
    { id: 'qa-3', track: 'Web Dev', q: 'What happens when a user types a URL into a browser and presses Enter?', a: 'Briefly: (1) Browser checks cache and resolves the domain IP via DNS, (2) Opens a TCP + TLS handshake with the server, (3) Sends an HTTP GET request, (4) Server returns HTML (plus status code like 200), (5) Browser parses HTML into the DOM, CSS into the CSSOM, executes JS, and paints the page.' },
    { id: 'qa-4', track: 'DSA', q: 'Why are hash maps (dictionaries) so popular for interview problems?', a: 'Hash maps give average O(1) lookup, insertion, and deletion by key. Whenever you need to count frequencies, check duplicates, or turn an O(n²) nested loop (like Two Sum) into an O(n) single pass, a hash map is usually the first tool to reach for.' },
    { id: 'qa-5', track: 'AI & ML', q: 'What is overfitting, and how do you reduce it?', a: 'Overfitting happens when a model memorizes noise in the training data and performs poorly on unseen test data. Common fixes include gathering more diverse data, keeping a clean validation split, reducing model complexity, applying regularization, or using cross-validation.' },
    { id: 'qa-6', track: 'Cybersecurity', q: 'How do parameterized queries prevent SQL injection?', a: 'Parameterized queries separate SQL code structure from user-supplied data. The database driver treats input strictly as a literal value — never executable SQL syntax — so malicious characters like quotes or OR 1=1 cannot alter the query logic.' },
    { id: 'qa-7', track: 'Behavioral', q: 'Tell me about a technical problem you struggled with and how you solved it. (STAR)', a: 'Use STAR: Situation (1 sentence context), Task (what needed to work), Action (specific debugging steps you personally took — reading logs, isolating the bug, testing assumptions), and Result (what worked + one lesson learned you now apply proactively).' },
    { id: 'qa-8', track: 'Behavioral', q: 'Why should we hire you as an intern when you are still learning?', a: 'Highlight three proofs: (1) fundamentals you practice weekly, (2) shipped projects with real GitHub commits & documentation showing follow-through, and (3) curiosity + coachability — mention how you quickly turn feedback into working improvements.' }
  ];

  const OUTREACH_TEMPLATES = [
    {
      id: 'tpl-1',
      title: 'Cold Email for an Internship Inquiry',
      audience: 'Startup Founders & Engineering Managers',
      body: `Subject: CS Student & Python/Web Builder — Summer Internship Inquiry

Hi [Name],

I recently explored [Company]'s work on [specific product/feature] and admired how thoughtfully it solves [problem]. I'm a [Year] student studying [Major] and building practical projects in [Skill 1, Skill 2].

Recently, I built [Project Name] ([GitHub / Demo Link]), which [1-line measurable outcome]. I'd love to contribute to [Company] as an intern this [Season] and learn alongside your team.

I've attached my 1-page resume. Would you be open to a brief 10-minute chat or pointing me toward your internship application process?

Best regards,
[Your Name] | [LinkedIn] | [Portfolio URL]`
    },
    {
      id: 'tpl-2',
      title: 'LinkedIn Connection Note (Mentorship)',
      audience: 'Alumni & Junior Engineers',
      body: `Hi [Name], I noticed we both study/studied [College/Major] and I'm currently working toward an internship in [Career Path]. Your journey into [Role] really inspired me! Would love to connect and, if you have 5 minutes sometime, hear one tip you wish you'd known as a student.`
    },
    {
      id: 'tpl-3',
      title: 'Post-Interview Thank-You Email',
      audience: 'Hiring Managers & Interviewers',
      body: `Subject: Thank you — [Role] Interview

Hi [Interviewer Name],

Thank you for taking the time to speak with me today about the [Role] internship. I really enjoyed discussing [specific topic or project mentioned in the interview] and learning how your team approaches [process/goal].

Our conversation made me even more excited to contribute my skills in [Skill 1, Skill 2]. Please feel free to reach out if you'd like any additional context on my projects.

Warm regards,
[Your Name]`
    }
  ];

  const SEARCH_CHECKLIST = [
    { id: 'chk-1', title: 'Keep a weekly target list of 15–20 companies & university portals' },
    { id: 'chk-2', title: 'Customize the top 2 resume bullet points for each role category' },
    { id: 'chk-3', title: 'Pin 2–3 best projects with clean READMEs on your GitHub profile' },
    { id: 'chk-4', title: 'Ask alumni & seniors for referrals with a concise, respectful note' },
    { id: 'chk-5', title: 'Track every application date, role link, and follow-up reminder' },
    { id: 'chk-6', title: 'Do at least two mock behavioral + technical walkthroughs before interviews' }
  ];

  const WEEKLY_ACTIVITY_DEMO = [
    { day: 'Mon', hours: 1.5, focus: 'Python & Lists' },
    { day: 'Tue', hours: 2.0, focus: 'SQL JOINs' },
    { day: 'Wed', hours: 1.0, focus: 'Git & README' },
    { day: 'Thu', hours: 2.5, focus: 'Project Build' },
    { day: 'Fri', hours: 1.8, focus: 'DSA Practice' },
    { day: 'Sat', hours: 3.2, focus: 'Portfolio UI' },
    { day: 'Sun', hours: 1.5, focus: 'Interview Prep' }
  ];

  const DEFAULT_RESUME = {
    template: 'modern',
    personal: {
      fullName: '',
      targetRole: '',
      email: '',
      phone: '',
      location: '',
      github: '',
      linkedin: '',
      summary: ''
    },
    education: [],
    skills: ['Python', 'SQL', 'HTML5', 'CSS3', 'JavaScript', 'Git & GitHub'],
    projects: [],
    certifications: [],
    experience: []
  };

  window.SkillBridge.data = {
    CAREERS,
    ASSESSMENT_QUESTIONS,
    SKILLS,
    ROADMAPS,
    PROJECTS,
    SAMPLE_INTERNSHIPS,
    INTERVIEW_QA,
    OUTREACH_TEMPLATES,
    SEARCH_CHECKLIST,
    WEEKLY_ACTIVITY_DEMO,
    DEFAULT_RESUME
  };
})();
