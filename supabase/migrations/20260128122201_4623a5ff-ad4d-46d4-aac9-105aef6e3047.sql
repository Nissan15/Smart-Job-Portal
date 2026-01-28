-- Create profiles table for user data
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  full_name TEXT,
  email TEXT,
  phone TEXT,
  location TEXT,
  bio TEXT,
  skills TEXT[] DEFAULT '{}',
  experience_years INTEGER DEFAULT 0,
  avatar_url TEXT,
  resume_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create jobs table
CREATE TABLE public.jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  company_logo TEXT,
  location TEXT NOT NULL,
  job_type TEXT NOT NULL CHECK (job_type IN ('full-time', 'part-time', 'contract', 'remote', 'internship')),
  salary_min INTEGER,
  salary_max INTEGER,
  description TEXT NOT NULL,
  requirements TEXT[] DEFAULT '{}',
  skills_required TEXT[] DEFAULT '{}',
  experience_level TEXT CHECK (experience_level IN ('entry', 'mid', 'senior', 'lead')),
  posted_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  expires_at TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

-- Jobs should be publicly readable
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Jobs are publicly readable"
  ON public.jobs FOR SELECT
  USING (is_active = true);

-- Create saved_jobs table for bookmarks
CREATE TABLE public.saved_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  job_id UUID REFERENCES public.jobs(id) ON DELETE CASCADE NOT NULL,
  saved_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  UNIQUE(user_id, job_id)
);

ALTER TABLE public.saved_jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their saved jobs"
  ON public.saved_jobs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can save jobs"
  ON public.saved_jobs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can unsave jobs"
  ON public.saved_jobs FOR DELETE
  USING (auth.uid() = user_id);

-- Create job_applications table
CREATE TABLE public.job_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  job_id UUID REFERENCES public.jobs(id) ON DELETE CASCADE NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'interview', 'offered', 'rejected')),
  cover_letter TEXT,
  applied_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  UNIQUE(user_id, job_id)
);

ALTER TABLE public.job_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their applications"
  ON public.job_applications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can apply to jobs"
  ON public.job_applications FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_job_applications_updated_at
  BEFORE UPDATE ON public.job_applications
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample jobs
INSERT INTO public.jobs (title, company, company_logo, location, job_type, salary_min, salary_max, description, requirements, skills_required, experience_level) VALUES
('Senior Frontend Developer', 'TechCorp Inc.', 'https://api.dicebear.com/7.x/initials/svg?seed=TC', 'San Francisco, CA', 'full-time', 120000, 180000, 'We are looking for a passionate Senior Frontend Developer to join our team. You will be responsible for building and maintaining our web applications.', ARRAY['5+ years of experience in frontend development', 'Strong understanding of React and TypeScript', 'Experience with modern CSS frameworks'], ARRAY['React', 'TypeScript', 'Tailwind CSS', 'Next.js'], 'senior'),
('Backend Engineer', 'DataFlow Systems', 'https://api.dicebear.com/7.x/initials/svg?seed=DF', 'New York, NY', 'full-time', 100000, 150000, 'Join our backend team to build scalable microservices and APIs that power our data platform.', ARRAY['3+ years backend development experience', 'Proficiency in Node.js or Python', 'Database design experience'], ARRAY['Node.js', 'Python', 'PostgreSQL', 'AWS'], 'mid'),
('Full Stack Developer', 'StartupXYZ', 'https://api.dicebear.com/7.x/initials/svg?seed=SX', 'Remote', 'remote', 80000, 120000, 'Exciting opportunity to work on our cutting-edge SaaS platform from anywhere in the world.', ARRAY['2+ years full stack experience', 'React and Node.js proficiency', 'Startup mentality'], ARRAY['React', 'Node.js', 'MongoDB', 'Docker'], 'mid'),
('Junior Developer', 'Innovation Labs', 'https://api.dicebear.com/7.x/initials/svg?seed=IL', 'Austin, TX', 'full-time', 60000, 80000, 'Perfect opportunity for recent graduates to start their career in tech. Mentorship included!', ARRAY['Bachelor degree in CS or related field', 'Basic programming knowledge', 'Eager to learn'], ARRAY['JavaScript', 'HTML', 'CSS', 'Git'], 'entry'),
('DevOps Engineer', 'CloudScale Co.', 'https://api.dicebear.com/7.x/initials/svg?seed=CS', 'Seattle, WA', 'full-time', 130000, 170000, 'Lead our infrastructure automation and help us scale to millions of users.', ARRAY['4+ years DevOps experience', 'Strong Kubernetes knowledge', 'CI/CD expertise'], ARRAY['Kubernetes', 'Terraform', 'AWS', 'CI/CD'], 'senior'),
('Product Designer', 'DesignHub', 'https://api.dicebear.com/7.x/initials/svg?seed=DH', 'Los Angeles, CA', 'full-time', 90000, 130000, 'Create beautiful and intuitive user experiences for our suite of products.', ARRAY['3+ years product design experience', 'Figma proficiency', 'User research skills'], ARRAY['Figma', 'UI/UX', 'Prototyping', 'User Research'], 'mid'),
('Data Scientist', 'AI Innovations', 'https://api.dicebear.com/7.x/initials/svg?seed=AI', 'Boston, MA', 'full-time', 140000, 190000, 'Work on cutting-edge machine learning models that power our AI products.', ARRAY['PhD or Masters in relevant field', 'Strong Python and ML skills', 'Publication track record preferred'], ARRAY['Python', 'TensorFlow', 'PyTorch', 'Machine Learning'], 'senior'),
('Mobile Developer', 'AppWorks', 'https://api.dicebear.com/7.x/initials/svg?seed=AW', 'Chicago, IL', 'contract', 70, 100, 'Build beautiful mobile apps using React Native for our clients.', ARRAY['2+ years mobile development', 'React Native experience', 'iOS or Android native knowledge'], ARRAY['React Native', 'iOS', 'Android', 'TypeScript'], 'mid'),
('QA Engineer', 'QualityFirst', 'https://api.dicebear.com/7.x/initials/svg?seed=QF', 'Denver, CO', 'full-time', 75000, 100000, 'Ensure our products meet the highest quality standards through automated testing.', ARRAY['2+ years QA experience', 'Test automation skills', 'Attention to detail'], ARRAY['Selenium', 'Jest', 'Cypress', 'API Testing'], 'mid'),
('Technical Writer', 'DocuTech', 'https://api.dicebear.com/7.x/initials/svg?seed=DT', 'Remote', 'part-time', 50000, 70000, 'Create clear and comprehensive documentation for our developer tools.', ARRAY['Strong writing skills', 'Technical background', 'API documentation experience'], ARRAY['Technical Writing', 'API Documentation', 'Markdown', 'Git'], 'entry');