import { createClient } from '@supabase/supabase-js'
import { corsHeaders } from '../_shared/cors.ts'

const supabaseClient = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
)

const jobsToAdd = [
  {
    title: 'Vue.js Developer',
    company: 'WebFlow Studios',
    company_logo: 'https://api.dicebear.com/7.x/initials/svg?seed=WF',
    location: 'Toronto, Canada',
    job_type: 'full-time',
    salary_min: 85000,
    salary_max: 125000,
    description: 'Build responsive web applications using Vue.js and modern JavaScript.',
    requirements: ['2+ years Vue.js experience', 'JavaScript/TypeScript proficiency', 'REST API integration'],
    skills_required: ['Vue.js', 'JavaScript', 'TypeScript', 'CSS'],
    experience_level: 'mid'
  },
  // ... add all other jobs here
]

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { count } = await supabaseClient
      .from('jobs')
      .select('*', { count: 'exact', head: true })

    if (count && count >= 30) {
      return new Response(
        JSON.stringify({ message: 'Jobs already seeded', count }),
        { headers: corsHeaders, status: 200 }
      )
    }

    // Insert jobs in batches
    for (let i = 0; i < jobsToAdd.length; i += 5) {
      const batch = jobsToAdd.slice(i, i + 5)
      const { error } = await supabaseClient
        .from('jobs')
        .insert(batch)

      if (error) {
        console.error(`Batch ${i / 5} error:`, error)
      }
      
      // Delay between batches
      await new Promise(resolve => setTimeout(resolve, 100))
    }

    return new Response(
      JSON.stringify({ message: 'Jobs seeded successfully', count: jobsToAdd.length }),
      { headers: corsHeaders, status: 200 }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: corsHeaders, status: 400 }
    )
  }
})
