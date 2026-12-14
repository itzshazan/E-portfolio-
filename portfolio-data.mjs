export const email = 'shazankhan324@gmail.com';
export const github = 'https://github.com/itzshazan';
export const linkedin = 'https://www.linkedin.com/in/shazan-khan-0017b3380';

export const zobiqueWork = [
  {
    name: 'Voicenity',
    key: 'voicenity',
    heading: ['Voicenity'],
    role: 'UI design and frontend development',
    url: 'https://voicenity.zobique.com/',
    contribution: 'I design the interface and build the entire frontend for Voicenity. Sales teams use it to set up AI voice agents and see which leads to call back.'
  },
  {
    name: 'DoctorRating',
    key: 'doctorrating',
    heading: ['Doctor', 'Rating'],
    role: 'Full-stack development',
    url: 'https://doctorrating.in/',
    contribution: 'I built DoctorRating from scratch so patients can check a doctor’s registration. I’m now building individual practice websites for doctors on the platform.'
  },
  {
    name: 'Vastav Intellect',
    key: 'vastav',
    heading: ['Vastav', 'Intellect'],
    role: 'AI research and implementation',
    url: 'https://www.zobiquelabs.com/case-studies/vastav-intellect-lead-research-engine',
    contribution: 'I compared the cost of AI tools for sales research, then built a workflow that uses Serper to find sources, Jina AI to extract text and Gemini to classify leads.'
  },
  {
    name: 'Bizowl',
    key: 'bizowl',
    heading: ['Bizowl'],
    role: 'Frontend redesign',
    url: 'https://www.bizzowl.com/',
    contribution: 'I redesigned Bizowl’s frontend to help founders explore the marketplace and find services that fit their stage of business.'
  },
  {
    name: 'Fahad Electrical Engineering',
    key: 'fahad',
    heading: ['Fahad', 'Electrical', 'Engineering'],
    role: 'Service website UI',
    url: 'https://fahadelectrical.com/',
    contribution: 'I helped design the service pages and enquiry flow for industrial customers looking for motor, pump and transformer repairs.'
  },
  {
    name: 'The Silver Button',
    key: 'silver',
    heading: ['The Silver', 'Button'],
    role: 'E-commerce UI',
    url: 'https://silverbutton.in/',
    contribution: 'I worked on the storefront UI, from browsing handloom and linen collections to viewing fabric details up close on product pages.'
  },
  {
    name: 'Zobique Labs',
    key: 'zobique',
    heading: ['Zobique', 'Labs'],
    role: 'Website redesign',
    url: 'https://www.zobiquelabs.com/',
    contribution: 'I redesigned the entire agency website, linking each service to relevant case studies and giving visitors a clear way to start a project.'
  }
];

export const projects = [
  {
    name: 'VentureAI', image: 'ventureai', category: 'Pitch deck analysis', ai: true,
    description: 'VentureAI reads a founder’s pitch deck and uses AI agents to find venture capital firms and angel investors that fit the pitch.',
    tools: ['Next.js', 'Tailwind CSS', 'FastAPI', 'Supabase', 'LangChain', 'LangGraph'],
    url: 'https://ai-startup-evaluation-platform-oz9m.vercel.app/',
    repository: 'https://github.com/itzshazan/VentureAi', action: 'Visit VentureAI'
  },
  {
    name: 'FeedSense', image: 'feedsense', category: 'Sentiment analysis', ai: true,
    description: 'FeedSense uses a hybrid BERT–GRU model to identify sentiment in feedback as it comes in.',
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'BERT–GRU', 'Supabase'],
    url: 'https://feedsense.vercel.app/', action: 'Visit FeedSense'
  },
  {
    name: 'Student Performance Predictor', image: 'student_performance', category: 'Machine learning', ai: true,
    description: 'A web app that predicts academic performance from historical student data and presents the results through interactive 3D visualizations.',
    tools: ['Three.js', 'Flask', 'SQL', 'JavaScript', 'Tailwind CSS'],
    url: 'https://student-performance-prediction-rho.vercel.app/', action: 'Open the predictor'
  },
  {
    name: 'Tutor Quest', image: 'tutor_quest', category: 'Local tutor search',
    description: 'Tutor Quest helps students find a tutor in their neighborhood, with real-time search, authenticated accounts, and row-level access controls.',
    tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Supabase'],
    url: 'https://tutor-quest-hub.vercel.app/', action: 'Visit Tutor Quest'
  },
  {
    name: 'SANKET', image: 'sanket', category: 'Landslide monitoring',
    description: 'A landslide early-warning project for India that combines rainfall and soil-moisture monitoring with slope-risk maps and photo-based road reporting.',
    tools: ['Weather data', 'Geospatial mapping', 'Field reporting'],
    url: 'https://sanket-2-two.vercel.app/', action: 'Visit SANKET'
  },
  {
    name: 'BlightScan', image: 'blight-scan', category: 'Computer vision', ai: true,
    description: 'A tomato-leaf screening tool that flags possible signs of early or late blight from a photo and shows a seven-day weather-based risk forecast.',
    tools: ['Image classification', 'PlantVillage', 'Weather data'],
    url: 'https://blight-scan.vercel.app/', action: 'Visit BlightScan'
  },
  {
    name: 'SecureShare', image: 'file-share', category: 'Network security',
    description: 'A network security project that demonstrates file encryption, integrity checks, expiring access, and a sharing audit trail.',
    tools: ['RSA', 'HMAC-SHA-256', 'Access controls'],
    url: 'https://file-share-six-self.vercel.app/', action: 'Visit SecureShare'
  },
  {
    name: 'Expense Tracker', image: 'expense-tracker', category: 'Personal finance',
    description: 'A web app to log purchases, scan receipts, set monthly budgets, review spending by category, and export reports as PDF or CSV.',
    tools: ['Receipt scanning', 'Budgeting', 'Reporting'],
    url: 'https://expense-tracker-jsp.onrender.com/', action: 'Open Expense Tracker'
  },
  {
    name: 'AyurBalance', image: 'ayurbalance', category: 'Android wellness app',
    description: 'An Android project inspired by Ayurveda. The app screens show a Prakriti questionnaire, a daily Vikriti check-in, food logging, and seasonal meal plans.',
    tools: ['Android', 'Kotlin', 'XML'],
    url: 'https://github.com/itzshazan/AyurBalance', action: 'View on GitHub',
    screenshots: [
      { image: 'ayurbalance-dashboard', label: 'Daily dashboard' },
      { image: 'ayurbalance-meal-plan', label: 'Seasonal meal plan' },
      { image: 'ayurbalance-dosha-guide', label: 'Onboarding' },
      { image: 'ayurbalance-food-logging', label: 'Food logging preview' },
      { image: 'ayurbalance-assessment', label: 'Prakriti assessment' },
      { image: 'ayurbalance-results', label: 'Assessment results' }
    ]
  }
];

export const skills = {
  Frontend: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Three.js', 'Figma'],
  'Backend & AI': ['Python', 'FastAPI', 'Flask', 'LangChain', 'LangGraph', 'BERT–GRU'],
  Data: ['PostgreSQL', 'Supabase', 'SQLite', 'SQLAlchemy', 'SQL'],
  'Mobile & Infra': ['Android', 'Kotlin', 'Java', 'Azure VM', 'Git', 'GitHub Actions', 'Vercel', 'Nginx']
};

export const faq = [
  ['What does Shazan build?', 'I build full-stack web applications and AI workflows. My work spans responsive interfaces, backend services, and models that help people make sense of data.'],
  ['Where does Shazan work?', 'I’m an AI Software Engineer Intern at Zobique Pvt. Ltd., where I work on intelligent web applications and LLM-powered backend workflows.'],
  ['What is Shazan studying?', 'I’m pursuing a B.Tech in Computer Science and Engineering at Manav Rachna University in Faridabad. My focus is AI, machine learning, and full-stack development.'],
  ['Which tools does Shazan use?', 'I use React and Next.js for interfaces, Python and FastAPI for backend services, PostgreSQL and Supabase for data, and LangChain and LangGraph for multi-agent systems.'],
  ['How can I get in touch?', 'Email me at ' + email + ' to discuss a project or role. You can also find me on LinkedIn and GitHub.']
];
