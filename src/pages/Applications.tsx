import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Header } from '@/components/Header';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { 
  FileText, 
  Loader2, 
  Building2,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Users
} from 'lucide-react';

interface Application {
  id: string;
  status: string;
  applied_at: string;
  jobs: {
    id: string;
    title: string;
    company: string;
    company_logo: string | null;
    location: string;
    job_type: string;
  };
}

const statusConfig: Record<string, { icon: any; color: string; label: string }> = {
  pending: { icon: Clock, color: 'bg-warning/10 text-warning border-warning/20', label: 'Pending Review' },
  reviewed: { icon: AlertCircle, color: 'bg-primary/10 text-primary border-primary/20', label: 'Under Review' },
  interview: { icon: Users, color: 'bg-accent/10 text-accent border-accent/20', label: 'Interview Stage' },
  offered: { icon: CheckCircle2, color: 'bg-success/10 text-success border-success/20', label: 'Offer Received' },
  rejected: { icon: XCircle, color: 'bg-destructive/10 text-destructive border-destructive/20', label: 'Not Selected' },
};

export default function Applications() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchApplications();
    }
  }, [user]);

  const fetchApplications = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('job_applications')
      .select(`
        id,
        status,
        applied_at,
        jobs (
          id,
          title,
          company,
          company_logo,
          location,
          job_type
        )
      `)
      .eq('user_id', user!.id)
      .order('applied_at', { ascending: false });

    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      setApplications((data as unknown as Application[]) || []);
    }
    setLoading(false);
  };

  const getTimeAgo = (date: string) => {
    const now = new Date();
    const applied = new Date(date);
    const diff = Math.floor((now.getTime() - applied.getTime()) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff < 7) return `${diff} days ago`;
    if (diff < 30) return `${Math.floor(diff / 7)} weeks ago`;
    return `${Math.floor(diff / 30)} months ago`;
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
          <h1 className="text-3xl font-bold">My Applications</h1>
          <p className="text-muted-foreground">
            Track the status of your job applications. {applications.length} applications.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Object.entries(statusConfig).map(([key, config]) => {
            const count = applications.filter(a => a.status === key).length;
            return (
              <div key={key} className={`p-4 rounded-xl border ${config.color}`}>
                <div className="flex items-center gap-2">
                  <config.icon className="h-5 w-5" />
                  <span className="text-2xl font-bold">{count}</span>
                </div>
                <p className="text-sm opacity-80 mt-1">{config.label}</p>
              </div>
            );
          })}
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="p-6 rounded-xl border">
                <div className="flex items-center gap-4">
                  <Skeleton className="h-12 w-12 rounded-xl" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-3 w-1/4" />
                  </div>
                  <Skeleton className="h-6 w-24" />
                </div>
              </div>
            ))}
          </div>
        ) : applications.length === 0 ? (
          <div className="text-center py-16">
            <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium">No applications yet</h3>
            <p className="text-muted-foreground">Start applying to jobs to track them here</p>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((application) => {
              const status = statusConfig[application.status] || statusConfig.pending;
              const StatusIcon = status.icon;
              
              return (
                <Card key={application.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12 rounded-xl border bg-muted">
                        <AvatarImage src={application.jobs.company_logo || undefined} />
                        <AvatarFallback className="rounded-xl bg-gradient-to-br from-primary/10 to-accent/10">
                          <Building2 className="h-5 w-5 text-primary" />
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate">{application.jobs.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {application.jobs.company} • {application.jobs.location}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground hidden sm:block">
                          Applied {getTimeAgo(application.applied_at)}
                        </span>
                        <Badge variant="outline" className={status.color}>
                          <StatusIcon className="h-3.5 w-3.5 mr-1" />
                          {status.label}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
