// Mock Supabase client for local development
// This allows testing without real Supabase credentials
import { SEED_JOBS } from '@/data/seed-jobs';

interface MockSession {
  user: {
    id: string;
    email: string;
    user_metadata?: {
      full_name?: string;
    };
  };
  access_token: string;
}

interface MockAuthResponse {
  data: {
    user?: {
      id: string;
      email: string;
    };
    session?: MockSession;
  };
  error: null | { message: string };
}

class MockSupabaseAuth {
  private session: MockSession | null = null;
  private authStateListeners: Array<(event: string, session: MockSession | null) => void> = [];

  constructor() {
    // Load session from localStorage
    const saved = localStorage.getItem('mock_auth_session');
    if (saved) {
      this.session = JSON.parse(saved);
    }
  }

  async signInWithPassword(credentials: { email: string; password: string }): Promise<MockAuthResponse> {
    // Mock validation
    if (!credentials.email || credentials.password.length < 6) {
      return {
        data: {},
        error: { message: 'Invalid credentials' }
      };
    }

    const user = {
      id: `user_${Date.now()}`,
      email: credentials.email
    };

    this.session = {
      user,
      access_token: `token_${Date.now()}`
    };

    localStorage.setItem('mock_auth_session', JSON.stringify(this.session));
    this.notifyAuthStateChange('SIGNED_IN', this.session);

    return {
      data: { user, session: this.session },
      error: null
    };
  }

  async signUp(credentials: { 
    email: string; 
    password: string;
    options?: {
      data?: {
        full_name?: string;
      };
    };
  }): Promise<MockAuthResponse> {
    // Mock validation
    if (!credentials.email || credentials.password.length < 6) {
      return {
        data: {},
        error: { message: 'Invalid credentials' }
      };
    }

    const user = {
      id: `user_${Date.now()}`,
      email: credentials.email
    };

    this.session = {
      user: {
        ...user,
        user_metadata: {
          full_name: credentials.options?.data?.full_name
        }
      },
      access_token: `token_${Date.now()}`
    };

    localStorage.setItem('mock_auth_session', JSON.stringify(this.session));
    this.notifyAuthStateChange('SIGNED_UP', this.session);

    return {
      data: { user: this.session.user, session: this.session },
      error: null
    };
  }

  async signOut(): Promise<{ error: null }> {
    this.session = null;
    localStorage.removeItem('mock_auth_session');
    this.notifyAuthStateChange('SIGNED_OUT', null);
    return { error: null };
  }

  async getSession() {
    return {
      data: { session: this.session }
    };
  }

  onAuthStateChange(callback: (event: string, session: MockSession | null) => void) {
    this.authStateListeners.push(callback);
    // Call immediately with current state
    callback('INITIAL', this.session);

    return {
      data: {
        subscription: {
          unsubscribe: () => {
            this.authStateListeners = this.authStateListeners.filter(l => l !== callback);
          }
        }
      }
    };
  }

  private notifyAuthStateChange(event: string, session: MockSession | null) {
    this.authStateListeners.forEach(listener => listener(event, session));
  }
}

class MockSupabaseClient {
  auth = new MockSupabaseAuth();
  private savedJobs: Set<string> = new Set();
  private userApplications: Set<string> = new Set();

  from(table: string) {
    if (table === 'jobs') {
      const self = this;
      
      // Create a query builder for jobs
      const createJobsQuery = () => {
        let filteredData = [...SEED_JOBS];

        const query = {
          select: (columns: string) => {
            return {
              order: (field: string, options: any) => {
                if (field === 'posted_at') {
                  if (options.ascending === false) {
                    filteredData.sort((a, b) => new Date(b.posted_at).getTime() - new Date(a.posted_at).getTime());
                  } else {
                    filteredData.sort((a, b) => new Date(a.posted_at).getTime() - new Date(b.posted_at).getTime());
                  }
                }
                return query;
              },
              or: (filter: string) => {
                // Parse filter like "title.ilike.%text%,company.ilike.%text%,description.ilike.%text%"
                const parts = filter.split(',').map(p => p.trim());
                filteredData = filteredData.filter(job => {
                  return parts.some(part => {
                    if (part.includes('title.ilike')) {
                      const searchText = part.split('.ilike.')[1].slice(1, -1).toLowerCase();
                      return (job.title || '').toLowerCase().includes(searchText);
                    }
                    if (part.includes('company.ilike')) {
                      const searchText = part.split('.ilike.')[1].slice(1, -1).toLowerCase();
                      return (job.company || '').toLowerCase().includes(searchText);
                    }
                    if (part.includes('description.ilike')) {
                      const searchText = part.split('.ilike.')[1].slice(1, -1).toLowerCase();
                      return (job.description || '').toLowerCase().includes(searchText);
                    }
                    return false;
                  });
                });
                return query;
              },
              ilike: (field: string, value: string) => {
                const searchText = value.slice(1, -1).toLowerCase(); // Remove % from both ends
                filteredData = filteredData.filter(job => {
                  const fieldValue = (job[field as keyof typeof SEED_JOBS[0]] as string) || '';
                  return fieldValue.toLowerCase().includes(searchText);
                });
                return query;
              },
              eq: (field: string, value: any) => {
                filteredData = filteredData.filter(job => job[field as keyof typeof SEED_JOBS[0]] === value);
                return query;
              },
              then: async (callback: any) => {
                return callback({ data: filteredData, error: null });
              },
              catch: async (callback: any) => {
                return callback(null);
              },
              [Symbol.toStringTag]: 'Promise',
              finally: async () => {},
            };
          }
        };

        // Make it awaitable
        return new Promise<{ data: any; error: any }>((resolve) => {
          resolve({ data: filteredData, error: null });
        }) as any;
      };

      return {
        select: (columns: string) => {
          let filteredData = [...SEED_JOBS];

          return {
            order: (field: string, options: any) => {
              if (field === 'posted_at') {
                if (options.ascending === false) {
                  filteredData.sort((a, b) => new Date(b.posted_at).getTime() - new Date(a.posted_at).getTime());
                } else {
                  filteredData.sort((a, b) => new Date(a.posted_at).getTime() - new Date(b.posted_at).getTime());
                }
              }
              
              const chainable = {
                or: (filter: string) => {
                  const parts = filter.split(',').map(p => p.trim());
                  filteredData = filteredData.filter(job => {
                    return parts.some(part => {
                      if (part.includes('title.ilike')) {
                        const searchText = part.split('.ilike.')[1].slice(1, -1).toLowerCase();
                        return (job.title || '').toLowerCase().includes(searchText);
                      }
                      if (part.includes('company.ilike')) {
                        const searchText = part.split('.ilike.')[1].slice(1, -1).toLowerCase();
                        return (job.company || '').toLowerCase().includes(searchText);
                      }
                      if (part.includes('description.ilike')) {
                        const searchText = part.split('.ilike.')[1].slice(1, -1).toLowerCase();
                        return (job.description || '').toLowerCase().includes(searchText);
                      }
                      return false;
                    });
                  });
                  return chainable;
                },
                ilike: (field: string, value: string) => {
                  const searchText = value.slice(1, -1).toLowerCase();
                  filteredData = filteredData.filter(job => {
                    const fieldValue = (job[field as keyof typeof SEED_JOBS[0]] as string) || '';
                    return fieldValue.toLowerCase().includes(searchText);
                  });
                  return chainable;
                },
                eq: (field: string, value: any) => {
                  filteredData = filteredData.filter(job => job[field as keyof typeof SEED_JOBS[0]] === value);
                  return chainable;
                },
                then: async (callback: any) => {
                  return callback({ data: filteredData, error: null });
                },
              };

              return Object.assign(Promise.resolve({ data: filteredData, error: null }), chainable);
            },
            data: filteredData,
            error: null
          };
        },
        insert: async (data: any) => {
          console.log(`Mock: Insert into ${table}`, data);
          return { data: data, error: null };
        },
        update: async (data: any) => ({
          data: data,
          error: null
        }),
        delete: async () => ({
          data: null,
          error: null
        })
      };
    }

    if (table === 'saved_jobs') {
      return {
        select: async (columns: string) => ({
          eq: (field: string, value: any) => ({
            data: Array.from(this.savedJobs).map(jobId => ({ job_id: jobId, user_id: value })),
            error: null
          }),
          data: Array.from(this.savedJobs).map(jobId => ({ job_id: jobId })),
          error: null
        }),
        insert: async (data: any) => {
          this.savedJobs.add(data.job_id);
          console.log(`Mock: Saved job ${data.job_id}`);
          return { data: data, error: null };
        },
        delete: async () => ({
          data: null,
          error: null
        }),
        eq: (field: string, value: any) => ({
          delete: async () => {
            this.savedJobs.delete(value);
            return { data: null, error: null };
          },
          data: Array.from(this.savedJobs).map(jobId => ({ job_id: jobId, user_id: value })),
          error: null
        })
      };
    }

    if (table === 'profiles') {
      return {
        insert: async (data: any) => {
          console.log(`Mock: Insert into ${table}`, data);
          return { data: data, error: null };
        },
        select: async (columns: string) => ({
          eq: (field: string, value: any) => ({
            single: async () => ({
              data: {
                user_id: value,
                full_name: 'Test User',
                skills: ['JavaScript', 'React', 'Node.js'],
                bio: 'A passionate developer',
              },
              error: null
            }),
            data: [],
            error: null
          }),
          data: [],
          error: null
        }),
        update: async (data: any) => ({
          data: data,
          error: null
        })
      };
    }

    if (table === 'job_applications') {
      return {
        select: async (columns: string) => ({
          eq: (field: string, value: any) => ({
            data: Array.from(this.userApplications).map(jobId => ({ job_id: jobId, user_id: value })),
            error: null
          }),
          data: [],
          error: null
        }),
        insert: async (data: any) => {
          this.userApplications.add(data.job_id);
          console.log(`Mock: Applied to job ${data.job_id}`);
          return { data: data, error: null };
        }
      };
    }

    // Default fallback
    return {
      insert: async (data: any) => {
        console.log(`Mock: Insert into ${table}`, data);
        return { data: data, error: null };
      },
      select: async () => ({
        data: [],
        error: null
      }),
      eq: (field: string, value: any) => ({
        single: async () => ({ data: null, error: null }),
        data: [],
        error: null
      }),
      update: async (data: any) => ({
        data: data,
        error: null
      }),
      delete: async () => ({
        data: null,
        error: null
      })
    };
  }
}

export const supabase = new MockSupabaseClient() as any;
export type Database = any;
