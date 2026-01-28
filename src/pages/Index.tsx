import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Briefcase, 
  Search, 
  Users, 
  TrendingUp, 
  ArrowRight, 
  Sparkles,
  CheckCircle2,
  Building2,
  MapPin
} from 'lucide-react';

const features = [
  {
    icon: Search,
    title: 'Smart Job Search',
    description: 'Find relevant opportunities with our intelligent search and filtering system.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Matching',
    description: 'Get personalized job recommendations based on your skills and experience.',
  },
  {
    icon: TrendingUp,
    title: 'Track Applications',
    description: 'Monitor your application status and never miss an opportunity.',
  },
  {
    icon: Users,
    title: 'Connect with Companies',
    description: 'Direct access to thousands of companies actively hiring.',
  },
];

const stats = [
  { value: '10,000+', label: 'Active Jobs' },
  { value: '5,000+', label: 'Companies' },
  { value: '50,000+', label: 'Candidates' },
  { value: '95%', label: 'Match Rate' },
];

const trustedCompanies = [
  'Google', 'Microsoft', 'Amazon', 'Meta', 'Apple', 'Netflix'
];

export default function Index() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      navigate('/dashboard');
    }
  }, [user, loading, navigate]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-1.5 gradient-primary rounded-lg group-hover:shadow-glow transition-all duration-300">
              <Briefcase className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-xl">JobSphere</span>
          </Link>

          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link to="/auth">Sign In</Link>
            </Button>
            <Button asChild>
              <Link to="/auth">
                Get Started
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-primary/20 to-transparent rounded-full blur-3xl" />
        
        <div className="container relative py-24 md:py-32 space-y-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Badge variant="secondary" className="px-4 py-1.5 text-sm">
              <Sparkles className="h-3.5 w-3.5 mr-2" />
              AI-Powered Job Matching
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Find Your Dream Job{' '}
              <span className="text-gradient">Matched to Your Skills</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Connect with thousands of opportunities that align with your experience, 
              skills, and career aspirations. Let AI do the matching for you.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="text-base px-8" asChild>
                <Link to="/auth">
                  Start Your Job Search
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8" asChild>
                <Link to="/auth">
                  <Building2 className="h-5 w-5 mr-2" />
                  For Employers
                </Link>
              </Button>
            </div>
          </div>

          {/* Featured job preview */}
          <div className="max-w-4xl mx-auto mt-16">
            <div className="relative rounded-2xl border bg-card shadow-xl overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 gradient-hero" />
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center">
                      <span className="text-white font-bold">G</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">Senior Product Designer</h3>
                      <p className="text-sm text-muted-foreground">Google</p>
                    </div>
                  </div>
                  <Badge className="bg-success/10 text-success border-success/20">98% Match</Badge>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    San Francisco, CA
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="h-4 w-4" />
                    Full-time
                  </span>
                  <span>$180K - $250K</span>
                </div>
                <div className="flex gap-2">
                  <Badge variant="outline">Figma</Badge>
                  <Badge variant="outline">UI/UX</Badge>
                  <Badge variant="outline">Design Systems</Badge>
                  <Badge variant="outline">Prototyping</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-gradient">{stat.value}</p>
                <p className="text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container space-y-16">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              Everything You Need to Land Your Next Role
            </h2>
            <p className="text-lg text-muted-foreground">
              Powerful tools designed to make your job search efficient and successful.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div 
                key={feature.title} 
                className="group p-6 rounded-2xl border bg-card hover:shadow-lg hover:border-primary/20 transition-all duration-300"
              >
                <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:shadow-glow transition-all duration-300">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <p className="text-center text-muted-foreground mb-8">
            Trusted by candidates from leading companies
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {trustedCompanies.map((company) => (
              <span key={company} className="text-xl font-semibold text-muted-foreground/50">
                {company}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container">
          <div className="relative rounded-3xl gradient-hero p-12 md:p-16 overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />
            
            <div className="relative max-w-2xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Ready to Find Your Perfect Match?
              </h2>
              <p className="text-lg text-white/80">
                Join thousands of professionals who found their dream jobs through JobMatch.
                Create your free account today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" variant="secondary" className="text-base px-8" asChild>
                  <Link to="/auth">
                    Get Started Free
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Link>
                </Button>
              </div>
              <div className="flex items-center justify-center gap-6 pt-4 text-sm text-white/60">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4" />
                  Free forever
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4" />
                  No credit card
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4" />
                  Instant access
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 gradient-primary rounded-lg">
                <Briefcase className="h-4 w-4 text-white" />
              </div>
              <span className="font-semibold">JobSphere</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 JobSphere. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
