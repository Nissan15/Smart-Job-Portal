import { supabase } from '@/integrations/supabase/client';

const jobsToAdd = [
  // JavaScript/TypeScript Jobs
  {
    title: 'Vue.js Developer',
    company: 'WebFlow Studios',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=WF',
    location: 'Toronto, Canada',
    job_type: 'full-time',
    salary_min: 85000,
    salary_max: 125000,
    description: 'Build responsive web applications using Vue.js and modern JavaScript.',
    requirements: ['2+ years Vue.js experience', 'JavaScript/TypeScript proficiency', 'REST API integration'],
    skills_required: ['Vue.js', 'JavaScript', 'TypeScript', 'CSS'],
    experience_level: 'mid'
  },
  {
    title: 'Angular Developer',
    company: 'EnterpriseFlow',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=EF',
    location: 'New York, NY',
    job_type: 'full-time',
    salary_min: 95000,
    salary_max: 145000,
    description: 'Develop enterprise-scale applications using Angular and modern web technologies.',
    requirements: ['3+ years Angular experience', 'RxJS knowledge', 'Strong TypeScript skills'],
    skills_required: ['Angular', 'TypeScript', 'RxJS', 'HTML', 'CSS'],
    experience_level: 'mid'
  },
  {
    title: 'JavaScript/Node.js Lead',
    company: 'Tech Vanguard',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=TV',
    location: 'San Francisco, CA',
    job_type: 'full-time',
    salary_min: 150000,
    salary_max: 200000,
    description: 'Lead a team of JavaScript developers building scalable backend services.',
    requirements: ['6+ years JavaScript experience', 'Node.js expertise', 'Team leadership'],
    skills_required: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'Redis'],
    experience_level: 'lead'
  },
  // Python Jobs
  {
    title: 'Django Developer',
    company: 'PythonPro Corp',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=PC',
    location: 'San Francisco, CA',
    job_type: 'full-time',
    salary_min: 100000,
    salary_max: 150000,
    description: 'Build web applications using Django and contribute to our backend infrastructure.',
    requirements: ['2+ years Django experience', 'Python proficiency', 'Database design'],
    skills_required: ['Python', 'Django', 'PostgreSQL', 'RESTful API'],
    experience_level: 'mid'
  },
  {
    title: 'Flask/FastAPI Developer',
    company: 'MicroServices Inc',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=MS',
    location: 'Remote',
    job_type: 'remote',
    salary_min: 90000,
    salary_max: 140000,
    description: 'Develop lightweight microservices using Flask or FastAPI.',
    requirements: ['2+ years Python web development', 'Flask or FastAPI experience', 'API design'],
    skills_required: ['Python', 'Flask', 'FastAPI', 'Docker', 'PostgreSQL'],
    experience_level: 'mid'
  },
  {
    title: 'Python Data Engineer',
    company: 'DataHub Analytics',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=DH',
    location: 'Seattle, WA',
    job_type: 'full-time',
    salary_min: 120000,
    salary_max: 170000,
    description: 'Design and build data pipelines and ETL processes using Python.',
    requirements: ['3+ years data engineering', 'Python expertise', 'SQL proficiency'],
    skills_required: ['Python', 'SQL', 'Apache Spark', 'AWS', 'Airflow'],
    experience_level: 'mid'
  },
  {
    title: 'Python/ML Engineer',
    company: 'AI Systems',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=AS',
    location: 'Boston, MA',
    job_type: 'full-time',
    salary_min: 130000,
    salary_max: 190000,
    description: 'Develop machine learning models and deploy them to production.',
    requirements: ['2+ years ML experience', 'Python and scikit-learn', 'Statistical analysis'],
    skills_required: ['Python', 'TensorFlow', 'scikit-learn', 'Pandas', 'NumPy'],
    experience_level: 'mid'
  },
  // Java Jobs
  {
    title: 'Java Backend Developer',
    company: 'EnterpriseSoft',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=ES',
    location: 'New York, NY',
    job_type: 'full-time',
    salary_min: 105000,
    salary_max: 160000,
    description: 'Build robust backend services using Java and modern frameworks.',
    requirements: ['3+ years Java experience', 'Spring Framework knowledge', 'Microservices architecture'],
    skills_required: ['Java', 'Spring Boot', 'Hibernate', 'Maven', 'PostgreSQL'],
    experience_level: 'mid'
  },
  {
    title: 'Spring Boot Developer',
    company: 'CloudBuild Ltd',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=CB',
    location: 'Chicago, IL',
    job_type: 'full-time',
    salary_min: 110000,
    salary_max: 165000,
    description: 'Develop enterprise applications using Spring Boot and cloud technologies.',
    requirements: ['2+ years Spring Boot', 'Java 11+', 'Docker and Kubernetes basics'],
    skills_required: ['Java', 'Spring Boot', 'Spring Cloud', 'Docker', 'Kubernetes'],
    experience_level: 'mid'
  },
  // C/C++ Jobs
  {
    title: 'C++ Developer',
    company: 'SystemsCore Inc',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=SC',
    location: 'Portland, OR',
    job_type: 'full-time',
    salary_min: 115000,
    salary_max: 170000,
    description: 'Develop high-performance systems using modern C++.',
    requirements: ['3+ years C++ experience', 'C++17 or later', 'Performance optimization'],
    skills_required: ['C++', 'C', 'CMake', 'Linux', 'Git'],
    experience_level: 'mid'
  },
  // Go Jobs
  {
    title: 'Go Developer',
    company: 'CloudNative Corp',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=CC',
    location: 'Remote',
    job_type: 'remote',
    salary_min: 110000,
    salary_max: 160000,
    description: 'Build scalable services and tools using Go.',
    requirements: ['2+ years Go experience', 'Concurrent programming', 'gRPC knowledge'],
    skills_required: ['Go', 'gRPC', 'Docker', 'Kubernetes', 'PostgreSQL'],
    experience_level: 'mid'
  },
  // Rust Jobs
  {
    title: 'Rust Developer',
    company: 'SafeCode Systems',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=SS',
    location: 'San Francisco, CA',
    job_type: 'full-time',
    salary_min: 130000,
    salary_max: 190000,
    description: 'Build safe and concurrent systems using Rust.',
    requirements: ['2+ years Rust experience', 'Systems programming knowledge', 'Ownership/borrowing expertise'],
    skills_required: ['Rust', 'Systems Programming', 'Concurrency', 'WebAssembly', 'Linux'],
    experience_level: 'mid'
  },
  // Cloud & DevOps Jobs
  {
    title: 'AWS Solutions Architect',
    company: 'CloudInnovation',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=CI',
    location: 'Seattle, WA',
    job_type: 'full-time',
    salary_min: 140000,
    salary_max: 200000,
    description: 'Design and implement AWS solutions for enterprise clients.',
    requirements: ['4+ years AWS experience', 'Solutions architecture', 'Cost optimization'],
    skills_required: ['AWS', 'EC2', 'S3', 'RDS', 'CloudFormation'],
    experience_level: 'senior'
  },
  {
    title: 'Azure Cloud Engineer',
    company: 'MicrosoftPartner',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=MP',
    location: 'New York, NY',
    job_type: 'full-time',
    salary_min: 130000,
    salary_max: 190000,
    description: 'Deploy and manage applications on Microsoft Azure platform.',
    requirements: ['3+ years Azure experience', 'Cloud infrastructure', 'ARM templates'],
    skills_required: ['Azure', 'VMs', 'Azure DevOps', 'ARM', 'PowerShell'],
    experience_level: 'mid'
  },
  {
    title: 'GCP Engineer',
    company: 'GooglePartner',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=GP',
    location: 'Mountain View, CA',
    job_type: 'full-time',
    salary_min: 130000,
    salary_max: 190000,
    description: 'Build scalable applications on Google Cloud Platform.',
    requirements: ['2+ years GCP experience', 'BigQuery knowledge', 'Kubernetes'],
    skills_required: ['GCP', 'BigQuery', 'Kubernetes', 'Cloud SQL', 'Firestore'],
    experience_level: 'mid'
  },
  // Containerization & Orchestration
  {
    title: 'Docker/Kubernetes Specialist',
    company: 'ContainerExperts',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=CE',
    location: 'Remote',
    job_type: 'remote',
    salary_min: 120000,
    salary_max: 175000,
    description: 'Containerize applications and manage Kubernetes clusters at scale.',
    requirements: ['3+ years container experience', 'Kubernetes expertise', 'Helm charts'],
    skills_required: ['Docker', 'Kubernetes', 'Helm', 'Docker Compose', 'Registry'],
    experience_level: 'mid'
  },
  // Full Stack Modern Stack
  {
    title: 'MERN Stack Developer',
    company: 'FullStackPro',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=FP',
    location: 'San Francisco, CA',
    job_type: 'full-time',
    salary_min: 95000,
    salary_max: 145000,
    description: 'Develop full-stack applications using MongoDB, Express, React, and Node.js.',
    requirements: ['2+ years MERN stack', 'React and Node.js expertise', 'RESTful API design'],
    skills_required: ['React', 'Node.js', 'MongoDB', 'Express', 'JavaScript'],
    experience_level: 'mid'
  },
  {
    title: 'Next.js Developer',
    company: 'ModernWeb Inc',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=MW',
    location: 'Remote',
    job_type: 'remote',
    salary_min: 100000,
    salary_max: 155000,
    description: 'Build modern web applications with Next.js and React.',
    requirements: ['2+ years Next.js experience', 'React mastery', 'Server-side rendering'],
    skills_required: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    experience_level: 'mid'
  },
  // Mobile Development
  {
    title: 'React Native Developer',
    company: 'MobileFirst Apps',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=MF',
    location: 'San Francisco, CA',
    job_type: 'full-time',
    salary_min: 95000,
    salary_max: 145000,
    description: 'Build cross-platform mobile apps using React Native.',
    requirements: ['2+ years React Native', 'React knowledge', 'Mobile development experience'],
    skills_required: ['React Native', 'React', 'JavaScript', 'Native APIs', 'Expo'],
    experience_level: 'mid'
  },
  {
    title: 'Swift/iOS Developer',
    company: 'AppleApp Dev',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=AD',
    location: 'Cupertino, CA',
    job_type: 'full-time',
    salary_min: 110000,
    salary_max: 165000,
    description: 'Develop native iOS applications using Swift and SwiftUI.',
    requirements: ['3+ years iOS development', 'Swift and Objective-C', 'iOS frameworks'],
    skills_required: ['Swift', 'SwiftUI', 'Xcode', 'iOS', 'Cocoa'],
    experience_level: 'mid'
  },
  {
    title: 'Kotlin/Android Developer',
    company: 'AndroidCorp',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=AC',
    location: 'Mountain View, CA',
    job_type: 'full-time',
    salary_min: 105000,
    salary_max: 160000,
    description: 'Build native Android applications using Kotlin and Jetpack.',
    requirements: ['3+ years Android development', 'Kotlin and Java', 'Android frameworks'],
    skills_required: ['Kotlin', 'Android', 'Jetpack', 'XML', 'Java'],
    experience_level: 'mid'
  },
  // DevSecOps & Security
  {
    title: 'DevSecOps Engineer',
    company: 'SecurityCloud Inc',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=SCI',
    location: 'San Francisco, CA',
    job_type: 'full-time',
    salary_min: 135000,
    salary_max: 195000,
    description: 'Implement security practices in CI/CD pipelines and cloud infrastructure.',
    requirements: ['3+ years DevOps/Security', 'Container security', 'Cloud security'],
    skills_required: ['Kubernetes', 'Docker', 'Terraform', 'Security Tools', 'SIEM'],
    experience_level: 'senior'
  },
];

export async function seedJobs() {
  try {
    // Check if jobs already exist to avoid duplicates
    const { count } = await supabase
      .from('jobs')
      .select('*', { count: 'exact', head: true });

    if (count && count >= jobsToAdd.length) {
      console.log(`Jobs already seeded (${count} jobs found), skipping...`);
      return true;
    }

    console.log(`Seeding ${jobsToAdd.length} new jobs...`);
    
    // Insert in batches of 5 to avoid rate limiting and ensure completion
    for (let i = 0; i < jobsToAdd.length; i += 5) {
      const batch = jobsToAdd.slice(i, i + 5);
      const { data, error } = await supabase
        .from('jobs')
        .insert(batch);

      if (error) {
        console.error(`Error seeding batch ${Math.floor(i / 5)}:`, error);
        continue;
      } else {
        console.log(`Seeded batch ${Math.floor(i / 5)} successfully (${batch.length} jobs)`);
      }
      
      // Small delay between batches to ensure database commits
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    console.log(`Successfully seeded all jobs`);
    return true;
  } catch (err) {
    console.error('Error seeding jobs:', err);
    return false;
  }
}
