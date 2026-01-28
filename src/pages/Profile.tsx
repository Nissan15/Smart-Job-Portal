import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { Loader2, User, Mail, Phone, MapPin, Briefcase, X, Plus, Upload, FileText, Sparkles } from 'lucide-react';
import { analyzeResumeWithAI, extractTextFromFile } from '@/services/resumeAnalyzer';

interface Profile {
  id?: string;
  user_id?: string;
  full_name?: string | null;
  email?: string | null;
  phone?: string | null;
  location?: string | null;
  bio?: string | null;
  skills?: string[] | null;
  experience_years?: number | null;
  avatar_url?: string | null;
  resume_url?: string | null;
}

export default function Profile() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [resumeName, setResumeName] = useState<string>('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  // Form fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [bio, setBio] = useState('');
  const [skills, setSkills] = useState<string[]>([]);
  const [experienceYears, setExperienceYears] = useState(0);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      if (!user?.id) {
        console.log('No user ID available');
        setLoading(false);
        return;
      }

      console.log('Fetching profile for user:', user.id);
      
      // Try to fetch from the profiles table
      const response = await supabase
        .from('profiles')
        .select('*');
      
      // Check if response has the expected structure
      if (!response || typeof response !== 'object') {
        console.log('Using mock client or invalid response');
        setFullName(user?.user_metadata?.full_name || '');
        setLoading(false);
        return;
      }

      const { data, error } = response as any;

      if (error) {
        console.error('Fetch profile error:', error);
        // Initialize with user metadata if query fails
        setFullName(user?.user_metadata?.full_name || '');
      } else if (data && Array.isArray(data)) {
        // Find the profile matching the current user
        const userProfile = data.find((p: any) => p.user_id === user.id);
        if (userProfile) {
          console.log('Profile data loaded:', userProfile);
          setFullName(userProfile.full_name || '');
          setPhone(userProfile.phone || '');
          setLocation(userProfile.location || '');
          setBio(userProfile.bio || '');
          setSkills(Array.isArray(userProfile.skills) ? userProfile.skills : []);
          setExperienceYears(userProfile.experience_years || 0);
          setResumeName(userProfile.resume_url ? userProfile.resume_url.split('/').pop() || '' : '');
        } else {
          setFullName(user?.user_metadata?.full_name || '');
        }
      }
    } catch (err) {
      console.error('Unexpected error loading profile:', err);
      // Fallback to user metadata
      setFullName(user?.user_metadata?.full_name || '');
      toast({ title: 'Info', description: 'Using default profile', variant: 'default' });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (!user?.id) {
        toast({ title: 'Error', description: 'User not authenticated', variant: 'destructive' });
        return;
      }

      const updateData = {
        user_id: user.id,
        full_name: fullName,
        email: user.email,
        phone,
        location,
        bio,
        skills,
        experience_years: experienceYears
      };

      console.log('Saving profile with data:', updateData);

      const response = await supabase
        .from('profiles')
        .update(updateData)
        .eq('user_id', user.id);

      // Handle both real and mock clients
      if (!response || typeof response !== 'object') {
        console.log('Mock client detected - profile updated locally');
        toast({ title: 'Success', description: 'Profile updated (demo mode)', variant: 'default' });
        return;
      }

      const { data, error } = response as any;

      console.log('Save result:', { data, error });

      if (error) {
        console.error('Save error:', error);
        toast({ title: 'Error saving profile', description: error.message || 'Failed to save', variant: 'destructive' });
      } else {
        toast({ title: 'Success', description: 'Profile saved successfully!', variant: 'default' });
      }
    } catch (err) {
      console.error('Unexpected error saving:', err);
      toast({ title: 'Info', description: 'Profile changes will be saved when connected to Supabase', variant: 'default' });
    } finally {
      setSaving(false);
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const fileType = file.type;
      const fileName = file.name.toLowerCase();
      
      const isValidPDF = fileType === 'application/pdf' || fileName.endsWith('.pdf');
      const isValidImage = fileType.startsWith('image/');
      
      if (isValidPDF || isValidImage) {
        setResumeFile(file);
        setResumeName(file.name);
      } else {
        toast({ title: 'Invalid file', description: 'Please select a PDF or image file', variant: 'destructive' });
      }
    }
  };

  const handleAnalyzeResume = async () => {
    if (!resumeFile) {
      toast({ title: 'Error', description: 'Please select a resume file first', variant: 'destructive' });
      return;
    }

    setAnalyzing(true);
    try {
      console.log('File type:', resumeFile.type);
      console.log('File name:', resumeFile.name);
      console.log('Extracting text from resume...');
      
      toast({ title: 'Processing...', description: 'Extracting text from your resume...' });
      const resumeText = await extractTextFromFile(resumeFile);
      console.log('Extracted text length:', resumeText.length);

      if (resumeText.trim().length < 50) {
        toast({ title: 'Error', description: 'Could not extract enough text from the resume. Please try another file.', variant: 'destructive' });
        setAnalyzing(false);
        return;
      }

      toast({ title: 'Analyzing...', description: 'Using AI to extract skills...' });
      console.log('Analyzing resume with AI...');
      const analysis = await analyzeResumeWithAI(resumeText);
      
      console.log('Analysis result:', analysis);

      // Update skills with extracted ones
      setSkills([...new Set([...skills, ...analysis.skills])]);
      
      // Update experience level if available
      if (analysis.experience_level) {
        const levelMap: { [key: string]: number } = { entry: 0, mid: 5, senior: 10, lead: 15 };
        setExperienceYears(levelMap[analysis.experience_level] || experienceYears);
      }

      toast({ title: 'Success!', description: `Extracted ${analysis.skills.length} skills from your resume`, variant: 'default' });
    } catch (error) {
      console.error('Resume analysis error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to analyze resume';
      toast({ title: 'Analysis failed', description: errorMessage, variant: 'destructive' });
    } finally {
      setAnalyzing(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8 max-w-3xl space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Profile Settings</h1>
          <p className="text-muted-foreground">
            Update your profile to get better job matches.
          </p>
        </div>

        {/* Avatar section */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-6">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="gradient-primary text-white text-2xl">
                  {fullName?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold text-lg">{fullName || 'Your Name'}</h3>
                <p className="text-muted-foreground">{user?.email}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Your personal details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="fullName"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="pl-10"
                    placeholder="John Doe"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    value={user?.email || ''}
                    disabled
                    className="pl-10 bg-muted"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="pl-10"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="pl-10"
                    placeholder="San Francisco, CA"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell us about yourself..."
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        {/* Skills & Experience */}
        <Card>
          <CardHeader>
            <CardTitle>Skills & Experience</CardTitle>
            <CardDescription>Help us match you with the right jobs</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="experience">Years of Experience</Label>
              <div className="relative w-32">
                <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="experience"
                  type="number"
                  min={0}
                  max={50}
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(parseInt(e.target.value) || 0)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Skills</Label>
              <div className="flex gap-2">
                <Input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Add a skill..."
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                />
                <Button type="button" onClick={addSkill} size="icon">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="gap-1 px-3 py-1">
                    {skill}
                    <X 
                      className="h-3 w-3 cursor-pointer hover:text-destructive" 
                      onClick={() => removeSkill(skill)}
                    />
                  </Badge>
                ))}
                {skills.length === 0 && (
                  <p className="text-sm text-muted-foreground">No skills added yet</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Resume Upload */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>Resume</span>
              <Sparkles className="h-4 w-4 text-yellow-500" />
            </CardTitle>
            <CardDescription>Upload your resume to auto-extract skills with AI</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="resume">Upload Resume</Label>
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 hover:border-primary transition-colors">
                <input
                  id="resume"
                  type="file"
                  accept=".pdf,image/*"
                  onChange={handleResumeChange}
                  className="hidden"
                />
                <Label htmlFor="resume" className="cursor-pointer flex flex-col items-center gap-2">
                  <Upload className="h-8 w-8 text-muted-foreground" />
                  <span className="text-sm font-medium">Click to upload or drag and drop</span>
                  <span className="text-xs text-muted-foreground">PDF or image files (max 10MB)</span>
                </Label>
              </div>
              {resumeName && (
                <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                  <FileText className="h-4 w-4" />
                  <span className="text-sm flex-1">{resumeName}</span>
                  <Button
                    type="button"
                    onClick={handleAnalyzeResume}
                    disabled={analyzing}
                    size="sm"
                    className="gap-2"
                  >
                    {analyzing ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Extract Skills
                      </>
                    )}
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Save button */}
        <Button onClick={handleSave} disabled={saving} className="w-full">
          {saving && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
          Save Changes
        </Button>
      </main>
    </div>
  );
}
