import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  MapPin, 
  Briefcase, 
  DollarSign, 
  Clock, 
  Bookmark, 
  BookmarkCheck,
  Building2,
  ArrowRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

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

interface JobCardProps {
  job: Job;
  isSaved?: boolean;
  onSave?: (jobId: string) => void;
  onUnsave?: (jobId: string) => void;
  onApply?: (job: Job) => void;
  userSkills?: string[];
}

const jobTypeColors: Record<string, string> = {
  'full-time': 'bg-success/10 text-success border-success/20',
  'part-time': 'bg-warning/10 text-warning border-warning/20',
  'contract': 'bg-accent/10 text-accent border-accent/20',
  'remote': 'bg-primary/10 text-primary border-primary/20',
  'internship': 'bg-muted text-muted-foreground border-muted',
};

const experienceLabels: Record<string, string> = {
  'entry': 'Entry Level',
  'mid': 'Mid Level',
  'senior': 'Senior Level',
  'lead': 'Lead / Principal',
};

export function JobCard({ 
  job, 
  isSaved = false, 
  onSave, 
  onUnsave, 
  onApply,
  userSkills = []
}: JobCardProps) {
  const [saving, setSaving] = useState(false);

  const formatSalary = (min: number | null, max: number | null) => {
    if (!min && !max) return null;
    const formatNum = (n: number) => {
      if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`;
      return `$${n}/hr`;
    };
    if (min && max) return `${formatNum(min)} - ${formatNum(max)}`;
    if (min) return `From ${formatNum(min)}`;
    return `Up to ${formatNum(max!)}`;
  };

  const getTimeAgo = (date: string) => {
    const now = new Date();
    const posted = new Date(date);
    const diff = Math.floor((now.getTime() - posted.getTime()) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff < 7) return `${diff} days ago`;
    if (diff < 30) return `${Math.floor(diff / 7)} weeks ago`;
    return `${Math.floor(diff / 30)} months ago`;
  };

  const matchingSkills = job.skills_required?.filter(skill => 
    userSkills.some(us => us.toLowerCase() === skill.toLowerCase())
  ) || [];
  
  const matchPercentage = job.skills_required?.length 
    ? Math.round((matchingSkills.length / job.skills_required.length) * 100)
    : 0;

  const handleSaveToggle = async () => {
    setSaving(true);
    if (isSaved && onUnsave) {
      await onUnsave(job.id);
    } else if (onSave) {
      await onSave(job.id);
    }
    setSaving(false);
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20 animate-fade-in">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12 rounded-xl border bg-muted">
              <AvatarImage src={job.company_logo || undefined} alt={job.company} />
              <AvatarFallback className="rounded-xl bg-gradient-to-br from-primary/10 to-accent/10">
                <Building2 className="h-5 w-5 text-primary" />
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors">
                {job.title}
              </h3>
              <p className="text-sm text-muted-foreground">{job.company}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "shrink-0 rounded-full",
              isSaved && "text-primary"
            )}
            onClick={handleSaveToggle}
            disabled={saving}
          >
            {isSaved ? (
              <BookmarkCheck className="h-5 w-5" />
            ) : (
              <Bookmark className="h-5 w-5" />
            )}
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {job.location}
          </span>
          {formatSalary(job.salary_min, job.salary_max) && (
            <span className="inline-flex items-center gap-1">
              <DollarSign className="h-3.5 w-3.5" />
              {formatSalary(job.salary_min, job.salary_max)}
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {getTimeAgo(job.posted_at)}
          </span>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className={cn("text-xs", jobTypeColors[job.job_type])}>
            <Briefcase className="h-3 w-3 mr-1" />
            {job.job_type.replace('-', ' ')}
          </Badge>
          {job.experience_level && (
            <Badge variant="secondary" className="text-xs">
              {experienceLabels[job.experience_level] || job.experience_level}
            </Badge>
          )}
          {matchPercentage > 0 && (
            <Badge className="text-xs bg-success/10 text-success border-success/20 hover:bg-success/20">
              {matchPercentage}% skill match
            </Badge>
          )}
        </div>
        
        <p className="text-sm text-muted-foreground line-clamp-2">
          {job.description}
        </p>
        
        {job.skills_required && job.skills_required.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {job.skills_required.slice(0, 4).map((skill) => (
              <Badge 
                key={skill} 
                variant="outline" 
                className={cn(
                  "text-xs font-normal",
                  matchingSkills.includes(skill) && "bg-success/10 text-success border-success/30"
                )}
              >
                {skill}
              </Badge>
            ))}
            {job.skills_required.length > 4 && (
              <Badge variant="outline" className="text-xs font-normal text-muted-foreground">
                +{job.skills_required.length - 4} more
              </Badge>
            )}
          </div>
        )}
      </CardContent>
      
      <CardFooter className="pt-0">
        <Button 
          className="w-full group/btn"
          onClick={() => onApply?.(job)}
        >
          Apply Now
          <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
        </Button>
      </CardFooter>
    </Card>
  );
}
