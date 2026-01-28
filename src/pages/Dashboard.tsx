import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Header } from '@/components/Header';
import { JobCard } from '@/components/JobCard';
import { SearchFilters, type SearchFilters as Filters } from '@/components/SearchFilters';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { seedJobs } from '@/services/seedJobs';
import { 
  Briefcase, 
  TrendingUp, 
  Sparkles,
  ChevronRight,
  Loader2
} from 'lucide-react';

interface Job {
  id: string;
  title: string;
  company: string;
  company_logo: string | null;
  location: string;
  job_type: string;
  salary_min: number | null;
  salary_max: number | null;
  description: string;
  skills_required: string[] | null;
  experience_level: string | null;
  posted_at: string;
}

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [jobs, setJobs] = useState<Job[]>([]);
  const [suggestedJobs, setSuggestedJobs] = useState<Job[]>([]);
  const [savedJobIds, setSavedJobIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [userSkills, setUserSkills] = useState<string[]>([]);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      const initializeDashboard = async () => {
        await checkAndSeedJobs();
        await fetchJobs();
        await fetchSavedJobs();
        await fetchUserProfile();
      };
      initializeDashboard();
    }
  }, [user]);

  const checkAndSeedJobs = async () => {
    try {
      const { count } = await supabase
        .from('jobs')
        .select('*', { count: 'exact', head: true });
      
      console.log(`Current job count: ${count}`);
      
      // If less than 30 jobs, seed the database
      if (count && count < 30) {
        console.log(`Only ${count} jobs found, seeding database...`);
        const success = await seedJobs();
        if (success) {
          console.log('Jobs seeded successfully');
        }
      }
    } catch (err) {
      console.error('Error checking jobs:', err);
    }
  };

  const fetchJobs = async (filters?: Filters) => {
    setLoading(true);
    let query = supabase.from('jobs').select('*').order('posted_at', { ascending: false });

    if (filters?.query) {
      query = query.or(`title.ilike.%${filters.query}%,company.ilike.%${filters.query}%,description.ilike.%${filters.query}%`);
    }
    if (filters?.location) {
      query = query.ilike('location', `%${filters.location}%`);
    }
    if (filters?.jobType && filters.jobType !== 'all') {
      query = query.eq('job_type', filters.jobType);
    }
    if (filters?.experienceLevel && filters.experienceLevel !== 'all') {
      query = query.eq('experience_level', filters.experienceLevel);
    }

    const { data, error } = await query;
    
    if (error) {
      toast({ title: 'Error fetching jobs', description: error.message, variant: 'destructive' });
    } else {
      setJobs(data || []);
      
      // Calculate skill matches for suggested jobs
      const jobsWithScores = (data || []).map((job: Job) => {
        let matchScore = 0;
        if (job.skills_required) {
          const userSkillsLower = userSkills.map(s => s.toLowerCase());
          job.skills_required.forEach((skillRequired: string) => {
            if (userSkillsLower.some(userSkill => userSkill.includes(skillRequired.toLowerCase()) || skillRequired.toLowerCase().includes(userSkill))) {
              matchScore++;
            }
          });
        }
        return { ...job, matchScore };
      });

      // Sort by match score (descending) and take top 3
      const sorted = jobsWithScores.sort((a: any, b: any) => b.matchScore - a.matchScore);
      setSuggestedJobs(sorted.slice(0, 3));
    }
    setLoading(false);
  };

  const fetchSavedJobs = async () => {
    const { data } = await supabase
      .from('saved_jobs')
      .select('job_id')
      .eq('user_id', user!.id);
    
    if (data) {
      setSavedJobIds(new Set(data.map(s => s.job_id)));
    }
  };

  const fetchUserProfile = async () => {
    const { data } = await supabase
      .from('profiles')
      .select('skills')
      .eq('user_id', user!.id)
      .maybeSingle();
    
    if (data?.skills) {
      setUserSkills(data.skills);
    }
  };

  const handleSaveJob = async (jobId: string) => {
    const { error } = await supabase.from('saved_jobs').insert({
      user_id: user!.id,
      job_id: jobId
    });
    
    if (error) {
      toast({ title: 'Error saving job', description: error.message, variant: 'destructive' });
    } else {
      setSavedJobIds(new Set([...savedJobIds, jobId]));
      toast({ title: 'Job saved!', description: 'You can find it in your saved jobs.' });
    }
  };

  const handleUnsaveJob = async (jobId: string) => {
    const { error } = await supabase
      .from('saved_jobs')
      .delete()
      .eq('user_id', user!.id)
      .eq('job_id', jobId);
    
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      const newSaved = new Set(savedJobIds);
      newSaved.delete(jobId);
      setSavedJobIds(newSaved);
    }
  };

  const handleApply = async (job: Job) => {
    // Check if already applied
    const { data: existing } = await supabase
      .from('job_applications')
      .select('id')
      .eq('user_id', user!.id)
      .eq('job_id', job.id)
      .maybeSingle();

    if (existing) {
      toast({ title: 'Already applied', description: 'You have already applied to this job.', variant: 'destructive' });
      return;
    }

    const { error } = await supabase.from('job_applications').insert({
      user_id: user!.id,
      job_id: job.id
    });

    if (error) {
      toast({ title: 'Application failed', description: error.message, variant: 'destructive' });
    } else {
      toast({ 
        title: 'Application submitted!', 
        description: `Your application to ${job.company} has been sent.` 
      });
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8 space-y-8">
        {/* Welcome section */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">
            Welcome back, <span className="text-gradient">{user?.user_metadata?.full_name?.split(' ')[0] || 'there'}</span>
          </h1>
          <p className="text-muted-foreground">
            Discover opportunities that match your skills and career goals.
          </p>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Briefcase className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{jobs.length}</p>
                <p className="text-sm text-muted-foreground">Available Jobs</p>
              </div>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent/10">
                <TrendingUp className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">{savedJobIds.size}</p>
                <p className="text-sm text-muted-foreground">Saved Jobs</p>
              </div>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-gradient-to-br from-success/10 to-success/5 border border-success/10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <Sparkles className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">{suggestedJobs.length}</p>
                <p className="text-sm text-muted-foreground">Top Matches</p>
              </div>
            </div>
          </div>
        </div>

        {/* Suggested for you section */}
        {suggestedJobs.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">Suggested for You</h2>
                <Badge variant="secondary" className="text-xs">AI Matched</Badge>
              </div>
              <Button variant="ghost" size="sm" className="group">
                View all
                <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {suggestedJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  isSaved={savedJobIds.has(job.id)}
                  onSave={handleSaveJob}
                  onUnsave={handleUnsaveJob}
                  onApply={handleApply}
                  userSkills={userSkills}
                />
              ))}
            </div>
          </section>
        )}

        {/* Search and filters */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Find Your Next Role</h2>
          <SearchFilters onSearch={fetchJobs} />
        </section>

        {/* All jobs */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">All Jobs</h2>
            <p className="text-sm text-muted-foreground">{jobs.length} positions found</p>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="p-6 rounded-xl border space-y-4">
                  <div className="flex items-center gap-3">
                    <Skeleton className="h-12 w-12 rounded-xl" />
                    <div className="space-y-2 flex-1">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-3 w-1/2" />
                    </div>
                  </div>
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-2/3" />
                  <div className="flex gap-2">
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-6 w-16" />
                  </div>
                  <Skeleton className="h-10 w-full" />
                </div>
              ))}
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-12">
              <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium">No jobs found</h3>
              <p className="text-muted-foreground">Try adjusting your search filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  isSaved={savedJobIds.has(job.id)}
                  onSave={handleSaveJob}
                  onUnsave={handleUnsaveJob}
                  onApply={handleApply}
                  userSkills={userSkills}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
