-- Add more jobs based on various skills and languages
INSERT INTO public.jobs (title, company, company_logo, location, job_type, salary_min, salary_max, description, requirements, skills_required, experience_level) VALUES

-- JavaScript/TypeScript Jobs
('Vue.js Developer', 'WebFlow Studios', 'https://api.dicebear.com/7.x/initials/svg?seed=WF', 'Toronto, Canada', 'full-time', 85000, 125000, 'Build responsive web applications using Vue.js and modern JavaScript.', ARRAY['2+ years Vue.js experience', 'JavaScript/TypeScript proficiency', 'REST API integration'], ARRAY['Vue.js', 'JavaScript', 'TypeScript', 'CSS'], 'mid'),
('Angular Developer', 'EnterpriseFlow', 'https://api.dicebear.com/7.x/initials/svg?seed=EF', 'New York, NY', 'full-time', 95000, 145000, 'Develop enterprise-scale applications using Angular and modern web technologies.', ARRAY['3+ years Angular experience', 'RxJS knowledge', 'Strong TypeScript skills'], ARRAY['Angular', 'TypeScript', 'RxJS', 'HTML', 'CSS'], 'mid'),
('JavaScript/Node.js Lead', 'Tech Vanguard', 'https://api.dicebear.com/7.x/initials/svg?seed=TV', 'San Francisco, CA', 'full-time', 150000, 200000, 'Lead a team of JavaScript developers building scalable backend services.', ARRAY['6+ years JavaScript experience', 'Node.js expertise', 'Team leadership'], ARRAY['JavaScript', 'Node.js', 'Express', 'MongoDB', 'Redis'], 'lead'),

-- Python Jobs
('Django Developer', 'PythonPro Corp', 'https://api.dicebear.com/7.x/initials/svg?seed=PC', 'San Francisco, CA', 'full-time', 100000, 150000, 'Build web applications using Django and contribute to our backend infrastructure.', ARRAY['2+ years Django experience', 'Python proficiency', 'Database design'], ARRAY['Python', 'Django', 'PostgreSQL', 'RESTful API'], 'mid'),
('Flask/FastAPI Developer', 'MicroServices Inc', 'https://api.dicebear.com/7.x/initials/svg?seed=MS', 'Remote', 'remote', 90000, 140000, 'Develop lightweight microservices using Flask or FastAPI.', ARRAY['2+ years Python web development', 'Flask or FastAPI experience', 'API design'], ARRAY['Python', 'Flask', 'FastAPI', 'Docker', 'PostgreSQL'], 'mid'),
('Python Data Engineer', 'DataHub Analytics', 'https://api.dicebear.com/7.x/initials/svg?seed=DH', 'Seattle, WA', 'full-time', 120000, 170000, 'Design and build data pipelines and ETL processes using Python.', ARRAY['3+ years data engineering', 'Python expertise', 'SQL proficiency'], ARRAY['Python', 'SQL', 'Apache Spark', 'AWS', 'Airflow'], 'mid'),
('Python/ML Engineer', 'AI Systems', 'https://api.dicebear.com/7.x/initials/svg?seed=AS', 'Boston, MA', 'full-time', 130000, 190000, 'Develop machine learning models and deploy them to production.', ARRAY['2+ years ML experience', 'Python and scikit-learn', 'Statistical analysis'], ARRAY['Python', 'TensorFlow', 'scikit-learn', 'Pandas', 'NumPy'], 'mid'),

-- Java Jobs
('Java Backend Developer', 'EnterpriseSoft', 'https://api.dicebear.com/7.x/initials/svg?seed=ES', 'New York, NY', 'full-time', 105000, 160000, 'Build robust backend services using Java and modern frameworks.', ARRAY['3+ years Java experience', 'Spring Framework knowledge', 'Microservices architecture'], ARRAY['Java', 'Spring Boot', 'Hibernate', 'Maven', 'PostgreSQL'], 'mid'),
('Spring Boot Developer', 'CloudBuild Ltd', 'https://api.dicebear.com/7.x/initials/svg?seed=CB', 'Chicago, IL', 'full-time', 110000, 165000, 'Develop enterprise applications using Spring Boot and cloud technologies.', ARRAY['2+ years Spring Boot', 'Java 11+', 'Docker and Kubernetes basics'], ARRAY['Java', 'Spring Boot', 'Spring Cloud', 'Docker', 'Kubernetes'], 'mid'),
('Java Architect', 'MegaCorp Solutions', 'https://api.dicebear.com/7.x/initials/svg?seed=MS', 'San Francisco, CA', 'full-time', 160000, 220000, 'Design and architect large-scale Java applications for enterprise clients.', ARRAY['8+ years Java experience', 'System design expertise', 'Team leadership'], ARRAY['Java', 'Spring', 'Microservices', 'AWS', 'Kubernetes'], 'lead'),

-- C/C++ Jobs
('C++ Developer', 'SystemsCore Inc', 'https://api.dicebear.com/7.x/initials/svg?seed=SC', 'Portland, OR', 'full-time', 115000, 170000, 'Develop high-performance systems using modern C++.', ARRAY['3+ years C++ experience', 'C++17 or later', 'Performance optimization'], ARRAY['C++', 'C', 'CMake', 'Linux', 'Git'], 'mid'),
('Embedded C Developer', 'Hardware Innovations', 'https://api.dicebear.com/7.x/initials/svg?seed=HI', 'Austin, TX', 'full-time', 100000, 155000, 'Write embedded C code for IoT and embedded systems.', ARRAY['3+ years embedded development', 'C proficiency', 'Hardware familiarity'], ARRAY['C', 'Embedded C', 'Arduino', 'RTOS', 'Low-level Programming'], 'mid'),

-- Go (Golang) Jobs
('Go Developer', 'CloudNative Corp', 'https://api.dicebear.com/7.x/initials/svg?seed=CC', 'Remote', 'remote', 110000, 160000, 'Build scalable services and tools using Go.', ARRAY['2+ years Go experience', 'Concurrent programming', 'gRPC knowledge'], ARRAY['Go', 'gRPC', 'Docker', 'Kubernetes', 'PostgreSQL'], 'mid'),
('Go/Rust Systems Engineer', 'PerformanceSoft', 'https://api.dicebear.com/7.x/initials/svg?seed=PS', 'San Francisco, CA', 'full-time', 130000, 190000, 'Build high-performance systems using Go and Rust.', ARRAY['3+ years systems programming', 'Go and/or Rust', 'Performance profiling'], ARRAY['Go', 'Rust', 'Linux', 'System Design', 'Networking'], 'mid'),

-- Rust Jobs
('Rust Developer', 'SafeCode Systems', 'https://api.dicebear.com/7.x/initials/svg?seed=SS', 'San Francisco, CA', 'full-time', 130000, 190000, 'Build safe and concurrent systems using Rust.', ARRAY['2+ years Rust experience', 'Systems programming knowledge', 'Ownership/borrowing expertise'], ARRAY['Rust', 'Systems Programming', 'Concurrency', 'WebAssembly', 'Linux'], 'mid'),

-- PHP/Laravel Jobs
('Laravel Developer', 'WebDevelopers Inc', 'https://api.dicebear.com/7.x/initials/svg?seed=WD', 'Austin, TX', 'full-time', 85000, 130000, 'Develop web applications using Laravel framework.', ARRAY['2+ years Laravel experience', 'PHP proficiency', 'Database design'], ARRAY['PHP', 'Laravel', 'MySQL', 'Redis', 'Vue.js'], 'mid'),

-- Cloud & DevOps Jobs
('AWS Solutions Architect', 'CloudInnovation', 'https://api.dicebear.com/7.x/initials/svg?seed=CI', 'Seattle, WA', 'full-time', 140000, 200000, 'Design and implement AWS solutions for enterprise clients.', ARRAY['4+ years AWS experience', 'Solutions architecture', 'Cost optimization'], ARRAY['AWS', 'EC2', 'S3', 'RDS', 'CloudFormation'], 'senior'),
('Azure Cloud Engineer', 'MicrosoftPartner', 'https://api.dicebear.com/7.x/initials/svg?seed=MP', 'New York, NY', 'full-time', 130000, 190000, 'Deploy and manage applications on Microsoft Azure platform.', ARRAY['3+ years Azure experience', 'Cloud infrastructure', 'ARM templates'], ARRAY['Azure', 'VMs', 'Azure DevOps', 'ARM', 'PowerShell'], 'mid'),
('GCP Engineer', 'GooglePartner', 'https://api.dicebear.com/7.x/initials/svg?seed=GP', 'Mountain View, CA', 'full-time', 130000, 190000, 'Build scalable applications on Google Cloud Platform.', ARRAY['2+ years GCP experience', 'BigQuery knowledge', 'Kubernetes'], ARRAY['GCP', 'BigQuery', 'Kubernetes', 'Cloud SQL', 'Firestore'], 'mid'),

-- Containerization & Orchestration
('Docker/Kubernetes Specialist', 'ContainerExperts', 'https://api.dicebear.com/7.x/initials/svg?seed=CE', 'Remote', 'remote', 120000, 175000, 'Containerize applications and manage Kubernetes clusters at scale.', ARRAY['3+ years container experience', 'Kubernetes expertise', 'Helm charts'], ARRAY['Docker', 'Kubernetes', 'Helm', 'Docker Compose', 'Registry'], 'mid'),

-- Database Jobs
('PostgreSQL DBA', 'DataWarehouse Co', 'https://api.dicebear.com/7.x/initials/svg?seed=DW', 'San Francisco, CA', 'full-time', 110000, 165000, 'Manage and optimize PostgreSQL databases for high-performance applications.', ARRAY['4+ years DBA experience', 'PostgreSQL expertise', 'Query optimization'], ARRAY['PostgreSQL', 'SQL', 'Replication', 'Backups', 'Monitoring'], 'mid'),
('MongoDB Expert', 'NoSQLSolutions', 'https://api.dicebear.com/7.x/initials/svg?seed=NS', 'Austin, TX', 'full-time', 105000, 160000, 'Design and optimize MongoDB databases and data models.', ARRAY['2+ years MongoDB experience', 'NoSQL design patterns', 'Aggregation framework'], ARRAY['MongoDB', 'NoSQL', 'Sharding', 'Replication', 'Aggregation'], 'mid'),

-- Full Stack Modern Stack
('MERN Stack Developer', 'FullStackPro', 'https://api.dicebear.com/7.x/initials/svg?seed=FP', 'San Francisco, CA', 'full-time', 95000, 145000, 'Develop full-stack applications using MongoDB, Express, React, and Node.js.', ARRAY['2+ years MERN stack', 'React and Node.js expertise', 'RESTful API design'], ARRAY['React', 'Node.js', 'MongoDB', 'Express', 'JavaScript'], 'mid'),
('MEAN Stack Developer', 'AngularExperts', 'https://api.dicebear.com/7.x/initials/svg?seed=AE', 'New York, NY', 'full-time', 100000, 150000, 'Build applications using MongoDB, Express, Angular, and Node.js.', ARRAY['2+ years MEAN stack', 'Angular expertise', 'TypeScript proficiency'], ARRAY['Angular', 'Node.js', 'MongoDB', 'Express', 'TypeScript'], 'mid'),
('Next.js Developer', 'ModernWeb Inc', 'https://api.dicebear.com/7.x/initials/svg?seed=MW', 'Remote', 'remote', 100000, 155000, 'Build modern web applications with Next.js and React.', ARRAY['2+ years Next.js experience', 'React mastery', 'Server-side rendering'], ARRAY['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'], 'mid'),

-- Mobile Development
('React Native Developer', 'MobileFirst Apps', 'https://api.dicebear.com/7.x/initials/svg?seed=MF', 'San Francisco, CA', 'full-time', 95000, 145000, 'Build cross-platform mobile apps using React Native.', ARRAY['2+ years React Native', 'React knowledge', 'Mobile development experience'], ARRAY['React Native', 'React', 'JavaScript', 'Native APIs', 'Expo'], 'mid'),
('Swift/iOS Developer', 'AppleApp Dev', 'https://api.dicebear.com/7.x/initials/svg?seed=AD', 'Cupertino, CA', 'full-time', 110000, 165000, 'Develop native iOS applications using Swift and SwiftUI.', ARRAY['3+ years iOS development', 'Swift and Objective-C', 'iOS frameworks'], ARRAY['Swift', 'SwiftUI', 'Xcode', 'iOS', 'Cocoa'], 'mid'),
('Kotlin/Android Developer', 'AndroidCorp', 'https://api.dicebear.com/7.x/initials/svg?seed=AC', 'Mountain View, CA', 'full-time', 105000, 160000, 'Build native Android applications using Kotlin and Jetpack.', ARRAY['3+ years Android development', 'Kotlin and Java', 'Android frameworks'], ARRAY['Kotlin', 'Android', 'Jetpack', 'XML', 'Java'], 'mid'),

-- QA & Testing
('Automation QA Engineer', 'QualityAssurance Plus', 'https://api.dicebear.com/7.x/initials/svg?seed=QA', 'Austin, TX', 'full-time', 80000, 125000, 'Automate testing processes and build robust test frameworks.', ARRAY['2+ years automation QA', 'Selenium or Cypress expertise', 'JavaScript or Python'], ARRAY['Selenium', 'Cypress', 'JavaScript', 'API Testing', 'CI/CD'], 'mid'),
('Performance QA Specialist', 'PerfTesting Labs', 'https://api.dicebear.com/7.x/initials/svg?seed=PT', 'Remote', 'remote', 85000, 135000, 'Conduct performance testing and load testing for web applications.', ARRAY['2+ years performance testing', 'JMeter or LoadRunner', 'Analysis skills'], ARRAY['JMeter', 'LoadRunner', 'Performance Analysis', 'Scripting', 'Linux'], 'mid'),

-- DevSecOps & Security
('DevSecOps Engineer', 'SecurityCloud Inc', 'https://api.dicebear.com/7.x/initials/svg?seed=SCI', 'San Francisco, CA', 'full-time', 135000, 195000, 'Implement security practices in CI/CD pipelines and cloud infrastructure.', ARRAY['3+ years DevOps/Security', 'Container security', 'Cloud security'], ARRAY['Kubernetes', 'Docker', 'Terraform', 'Security Tools', 'SIEM'], 'senior'),
('Security Engineer', 'CyberDefense Ltd', 'https://api.dicebear.com/7.x/initials/svg?seed=CD', 'New York, NY', 'full-time', 130000, 190000, 'Identify and mitigate security vulnerabilities in applications.', ARRAY['3+ years security experience', 'Penetration testing knowledge', 'OWASP familiarity'], ARRAY['Security', 'Penetration Testing', 'SIEM', 'Firewalls', 'Encryption'], 'mid'),

-- Infrastructure & SRE
('Site Reliability Engineer', 'InfrascaleCo', 'https://api.dicebear.com/7.x/initials/svg?seed=IC', 'San Francisco, CA', 'full-time', 140000, 200000, 'Build reliable and scalable infrastructure to support millions of users.', ARRAY['4+ years SRE/Operations', 'Linux expertise', 'Monitoring tools'], ARRAY['Kubernetes', 'Terraform', 'Prometheus', 'Linux', 'Python'], 'senior'),
('Infrastructure as Code Engineer', 'IAC Solutions', 'https://api.dicebear.com/7.x/initials/svg?seed=IAS', 'Remote', 'remote', 120000, 175000, 'Define and manage cloud infrastructure using Terraform and CloudFormation.', ARRAY['2+ years IaC', 'Terraform or CloudFormation', 'AWS or Azure'], ARRAY['Terraform', 'CloudFormation', 'AWS', 'Ansible', 'Python'], 'mid'),

-- API Development
('GraphQL Developer', 'APIFirst Corp', 'https://api.dicebear.com/7.x/initials/svg?seed=AF', 'San Francisco, CA', 'full-time', 105000, 160000, 'Build high-performance GraphQL APIs for modern applications.', ARRAY['2+ years GraphQL experience', 'Node.js or Python', 'Database design'], ARRAY['GraphQL', 'Node.js', 'Apollo', 'REST', 'PostgreSQL'], 'mid'),
('REST API Specialist', 'API Development Inc', 'https://api.dicebear.com/7.x/initials/svg?seed=AD', 'Austin, TX', 'full-time', 95000, 145000, 'Design and develop scalable REST APIs for multiple platforms.', ARRAY['2+ years REST API development', 'HTTP/HTTPS knowledge', 'API documentation'], ARRAY['REST', 'API Design', 'HTTP', 'Swagger', 'Node.js'], 'mid'),

-- Frontend Specialists
('CSS/Frontend Specialist', 'FrontendMasters', 'https://api.dicebear.com/7.x/initials/svg?seed=FM', 'San Francisco, CA', 'full-time', 90000, 140000, 'Master responsive design and modern CSS frameworks.', ARRAY['2+ years frontend experience', 'CSS expertise', 'Responsive design'], ARRAY['CSS', 'HTML', 'SCSS', 'Tailwind CSS', 'Figma'], 'mid'),
('Web Performance Engineer', 'SpeedOptimizers', 'https://api.dicebear.com/7.x/initials/svg?seed=SO', 'Remote', 'remote', 100000, 155000, 'Optimize web applications for maximum performance and speed.', ARRAY['2+ years web performance', 'JavaScript profiling', 'CDN knowledge'], ARRAY['JavaScript', 'Performance Tools', 'Web APIs', 'Webpack', 'Bundling'], 'mid'),

-- Data & Analytics
('BigData Engineer', 'DataScale Solutions', 'https://api.dicebear.com/7.x/initials/svg?seed=DS', 'Seattle, WA', 'full-time', 130000, 190000, 'Build large-scale data processing systems and data warehouses.', ARRAY['3+ years BigData', 'Spark or Hadoop', 'SQL expertise'], ARRAY['Apache Spark', 'Hadoop', 'Hive', 'AWS', 'SQL'], 'mid'),
('Analytics Engineer', 'AnalyticsFirst', 'https://api.dicebear.com/7.x/initials/svg?seed=AF', 'New York, NY', 'full-time', 110000, 165000, 'Build data models and analytical infrastructure for business intelligence.', ARRAY['2+ years analytics', 'SQL mastery', 'Data warehouse knowledge'], ARRAY['SQL', 'dbt', 'BigQuery', 'Looker', 'Python'], 'mid');
