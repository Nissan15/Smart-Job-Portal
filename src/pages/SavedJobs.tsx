import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Header } from '@/components/Header';
import { JobCard } from '@/components/JobCard';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Bookmark, Loader2 } from 'lucide-react';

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

export default function SavedJobs() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [savedJobs, setSavedJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [userSkills, setUserSkills] = useState<string[]>([]);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchSavedJobs();
      fetchUserProfile();
    }
  }, [user]);

  const fetchSavedJobs = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('saved_jobs')
      .select(`
        job_id,
        jobs (*)
      `)
      .eq('user_id', user!.id)
      .order('saved_at', { ascending: false });

    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      const jobs = data?.map(s => s.jobs).filter(Boolean) as Job[];
      setSavedJobs(jobs || []);
    }
    setLoading(false);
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

  const handleUnsaveJob = async (jobId: string) => {
    const { error } = await supabase
      .from('saved_jobs')
      .delete()
      .eq('user_id', user!.id)
      .eq('job_id', jobId);
    
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      setSavedJobs(savedJobs.filter(j => j.id !== jobId));
      toast({ title: 'Job removed', description: 'Job removed from saved list.' });
    }
  };

  const handleApply = async (job: Job) => {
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
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Saved Jobs</h1>
          <p className="text-muted-foreground">
            Jobs you've bookmarked for later. {savedJobs.length} saved.
          </p>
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
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        ) : savedJobs.length === 0 ? (
          <div className="text-center py-16">
            <Bookmark className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium">No saved jobs</h3>
            <p className="text-muted-foreground mb-4">Save jobs to review them later</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                isSaved={true}
                onUnsave={handleUnsaveJob}
                onApply={handleApply}
                userSkills={userSkills}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
