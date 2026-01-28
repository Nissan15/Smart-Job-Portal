// Sample job data for testing
export const SEED_JOBS = [
  {
    id: 'job_1',
    title: 'Senior React Developer',
    company: 'Google',
    company_logo: 'https://via.placeholder.com/48?text=Google',
    location: 'San Francisco, CA',
    job_type: 'full-time',
    salary_min: 150000,
    salary_max: 200000,
    description: 'We are looking for an experienced React Developer to join our team. You will work on cutting-edge web applications used by millions of users worldwide.',
    requirements: ['5+ years experience', 'React expertise', 'TypeScript knowledge'],
    skills_required: ['React', 'TypeScript', 'JavaScript', 'CSS', 'REST APIs'],
    experience_level: 'senior',
    posted_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    is_active: true
  },
  {
    id: 'job_2',
    title: 'Full Stack Developer',
    company: 'Microsoft',
    company_logo: 'https://via.placeholder.com/48?text=Microsoft',
    location: 'Seattle, WA',
    job_type: 'full-time',
    salary_min: 120000,
    salary_max: 180000,
    description: 'Join Microsoft\'s cloud team! We need talented full-stack developers to build scalable cloud solutions using Azure and modern web technologies.',
    requirements: ['3+ years experience', 'Node.js/Python', 'Cloud platforms'],
    skills_required: ['Node.js', 'Python', 'Azure', 'Docker', 'PostgreSQL'],
    experience_level: 'mid',
    posted_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    is_active: true
  },
  {
    id: 'job_3',
    title: 'UI/UX Designer',
    company: 'Apple',
    company_logo: 'https://via.placeholder.com/48?text=Apple',
    location: 'Cupertino, CA',
    job_type: 'full-time',
    salary_min: 110000,
    salary_max: 160000,
    description: 'Design beautiful and intuitive interfaces for Apple\'s ecosystem. Work with world-class designers and engineers to create products that delight millions.',
    requirements: ['4+ years design experience', 'Figma proficiency', 'iOS knowledge'],
    skills_required: ['Figma', 'UI Design', 'UX Research', 'iOS Design', 'Prototyping'],
    experience_level: 'mid',
    posted_at: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3 hours ago
    is_active: true
  },
  {
    id: 'job_4',
    title: 'Data Scientist',
    company: 'Amazon',
    company_logo: 'https://via.placeholder.com/48?text=Amazon',
    location: 'Seattle, WA',
    job_type: 'full-time',
    salary_min: 140000,
    salary_max: 210000,
    description: 'Build ML models and data pipelines for Amazon\'s core businesses. Work with massive datasets and cutting-edge ML technologies.',
    requirements: ['3+ years ML experience', 'Python/R expertise', 'SQL knowledge'],
    skills_required: ['Python', 'Machine Learning', 'SQL', 'Pandas', 'Statistics'],
    experience_level: 'mid',
    posted_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
    is_active: true
  },
  {
    id: 'job_5',
    title: 'Junior Frontend Engineer',
    company: 'Netflix',
    company_logo: 'https://via.placeholder.com/48?text=Netflix',
    location: 'Remote',
    job_type: 'remote',
    salary_min: 80000,
    salary_max: 120000,
    description: 'Start your career with Netflix! Build interfaces for streaming platform used by 250M+ members. Mentorship and growth opportunities.',
    requirements: ['1+ years experience', 'JavaScript/React basics', 'HTML/CSS'],
    skills_required: ['JavaScript', 'React', 'HTML', 'CSS', 'Git'],
    experience_level: 'entry',
    posted_at: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), // 8 hours ago
    is_active: true
  },
  {
    id: 'job_6',
    title: 'DevOps Engineer',
    company: 'Meta',
    company_logo: 'https://via.placeholder.com/48?text=Meta',
    location: 'Menlo Park, CA',
    job_type: 'full-time',
    salary_min: 130000,
    salary_max: 190000,
    description: 'Build and maintain infrastructure at Meta scale. Work on systems that serve billions of users across our platforms.',
    requirements: ['4+ years DevOps experience', 'Kubernetes expertise', 'Infrastructure as Code'],
    skills_required: ['Kubernetes', 'Docker', 'Terraform', 'AWS', 'Linux'],
    experience_level: 'senior',
    posted_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
    is_active: true
  },
  {
    id: 'job_7',
    title: 'Product Manager',
    company: 'Stripe',
    company_logo: 'https://via.placeholder.com/48?text=Stripe',
    location: 'San Francisco, CA',
    job_type: 'full-time',
    salary_min: 140000,
    salary_max: 220000,
    description: 'Shape the future of payments. Lead product initiatives at Stripe and work with engineers, designers, and merchants to build world-class products.',
    requirements: ['3+ years PM experience', 'B2B product experience', 'Analytics'],
    skills_required: ['Product Strategy', 'Analytics', 'Leadership', 'Communication'],
    experience_level: 'mid',
    posted_at: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(), // 18 hours ago
    is_active: true
  },
  {
    id: 'job_8',
    title: 'QA Engineer',
    company: 'Tesla',
    company_logo: 'https://via.placeholder.com/48?text=Tesla',
    location: 'Austin, TX',
    job_type: 'full-time',
    salary_min: 90000,
    salary_max: 140000,
    description: 'Ensure quality of Tesla\'s software products. Work on testing strategies, automation, and quality assurance for cutting-edge electric vehicles.',
    requirements: ['2+ years QA experience', 'Automation testing', 'Python/JavaScript'],
    skills_required: ['Testing', 'Automation', 'Python', 'CI/CD', 'Test Strategy'],
    experience_level: 'mid',
    posted_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    is_active: true
  },
  {
    id: 'job_9',
    title: 'Backend Engineer - Python',
    company: 'Airbnb',
    company_logo: 'https://via.placeholder.com/48?text=Airbnb',
    location: 'San Francisco, CA',
    job_type: 'full-time',
    salary_min: 140000,
    salary_max: 200000,
    description: 'Build scalable backend systems for Airbnb. Work on microservices, APIs, and database systems that power the travel platform.',
    requirements: ['3+ years backend experience', 'Python expertise', 'Microservices'],
    skills_required: ['Python', 'PostgreSQL', 'Microservices', 'Docker', 'AWS'],
    experience_level: 'mid',
    posted_at: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
    is_active: true
  },
  {
    id: 'job_10',
    title: 'Security Engineer',
    company: 'Uber',
    company_logo: 'https://via.placeholder.com/48?text=Uber',
    location: 'San Francisco, CA',
    job_type: 'full-time',
    salary_min: 160000,
    salary_max: 230000,
    description: 'Protect Uber\'s infrastructure and user data. Design and implement security solutions for a global platform.',
    requirements: ['5+ years security experience', 'Network security', 'Penetration testing'],
    skills_required: ['Security', 'Cryptography', 'Networking', 'Linux', 'Python'],
    experience_level: 'senior',
    posted_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 hours ago
    is_active: true
  }
];
