import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, MapPin, Filter, X } from 'lucide-react';

interface SearchFiltersProps {
  onSearch: (filters: SearchFilters) => void;
}

export interface SearchFilters {
  query: string;
  location: string;
  jobType: string;
  experienceLevel: string;
}

const jobTypes = [
  { value: 'all', label: 'All Types' },
  { value: 'full-time', label: 'Full Time' },
  { value: 'part-time', label: 'Part Time' },
  { value: 'contract', label: 'Contract' },
  { value: 'remote', label: 'Remote' },
  { value: 'internship', label: 'Internship' },
];

const experienceLevels = [
  { value: 'all', label: 'All Levels' },
  { value: 'entry', label: 'Entry Level' },
  { value: 'mid', label: 'Mid Level' },
  { value: 'senior', label: 'Senior Level' },
  { value: 'lead', label: 'Lead / Principal' },
];

export function SearchFilters({ onSearch }: SearchFiltersProps) {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState('all');
  const [experienceLevel, setExperienceLevel] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = () => {
    onSearch({ query, location, jobType, experienceLevel });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const clearFilters = () => {
    setQuery('');
    setLocation('');
    setJobType('all');
    setExperienceLevel('all');
    onSearch({ query: '', location: '', jobType: 'all', experienceLevel: 'all' });
  };

  const activeFiltersCount = [
    query,
    location,
    jobType !== 'all' ? jobType : '',
    experienceLevel !== 'all' ? experienceLevel : '',
  ].filter(Boolean).length;

  return (
    <div className="space-y-4">
      {/* Main search bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Job title, keywords, or company"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="pl-10 h-12"
          />
        </div>
        <div className="relative flex-1 sm:max-w-xs">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="City, state, or remote"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onKeyDown={handleKeyDown}
            className="pl-10 h-12"
          />
        </div>
        <Button onClick={handleSearch} className="h-12 px-8">
          <Search className="h-4 w-4 mr-2" />
          Search
        </Button>
      </div>

      {/* Filter toggle and active filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowFilters(!showFilters)}
          className="shrink-0"
        >
          <Filter className="h-4 w-4 mr-2" />
          Filters
          {activeFiltersCount > 0 && (
            <Badge variant="secondary" className="ml-2 h-5 min-w-5 rounded-full p-0 flex items-center justify-center">
              {activeFiltersCount}
            </Badge>
          )}
        </Button>

        {activeFiltersCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4 mr-1" />
            Clear all
          </Button>
        )}

        {/* Active filter badges */}
        <div className="flex flex-wrap gap-2">
          {jobType !== 'all' && (
            <Badge variant="secondary" className="gap-1">
              {jobTypes.find(t => t.value === jobType)?.label}
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => {
                  setJobType('all');
                  onSearch({ query, location, jobType: 'all', experienceLevel });
                }}
              />
            </Badge>
          )}
          {experienceLevel !== 'all' && (
            <Badge variant="secondary" className="gap-1">
              {experienceLevels.find(l => l.value === experienceLevel)?.label}
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => {
                  setExperienceLevel('all');
                  onSearch({ query, location, jobType, experienceLevel: 'all' });
                }}
              />
            </Badge>
          )}
        </div>
      </div>

      {/* Expandable filters */}
      {showFilters && (
        <div className="flex flex-wrap gap-4 p-4 bg-muted/50 rounded-lg animate-slide-up">
          <div className="flex-1 min-w-[200px]">
            <label className="text-sm font-medium mb-2 block">Job Type</label>
            <Select value={jobType} onValueChange={setJobType}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {jobTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="text-sm font-medium mb-2 block">Experience Level</label>
            <Select value={experienceLevel} onValueChange={setExperienceLevel}>
              <SelectTrigger>
                <SelectValue placeholder="Select level" />
              </SelectTrigger>
              <SelectContent>
                {experienceLevels.map((level) => (
                  <SelectItem key={level.value} value={level.value}>
                    {level.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end">
            <Button onClick={handleSearch}>Apply Filters</Button>
          </div>
        </div>
      )}
    </div>
  );
}
