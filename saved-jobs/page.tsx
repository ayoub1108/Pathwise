import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { client } from '../sanity/lib/sanity'
import Link from 'next/link'
import SaveJobButton from '@/components/SaveJobButton'

// Define types for job and saved jobs
type Job = {
  _id: string
  title: string
  company: string
  location: string
  salaryMin?: number
  salaryMax?: number
  jobType: string
  workStyle: string
  description: unknown[]
  skills?: string[]
  category?: {
    name: string
    icon?: string
  }
  createdAt: string
}

type UserWithSavedJobs = {
  _id: string
  savedJobs?: Job[]
}

export default async function SavedJobsPage() {
  const { userId } = await auth()
  
  if (!userId) {
    redirect('/sign-in')
  }
  
  // Get user with saved jobs
  const user = await client.fetch<UserWithSavedJobs>(`
    *[_type == "user" && clerkId == $userId][0] {
      _id,
      savedJobs[]-> {
        _id,
        title,
        company,
        location,
        salaryMin,
        salaryMax,
        jobType,
        workStyle,
        description,
        skills,
        category-> {
          name,
          icon
        },
        createdAt
      }
    }
  `, { userId })
  
  const savedJobs = user?.savedJobs || []
  
  return (
    <div style={{
      padding: '120px 60px 40px',
      background: '#0b0f0f',
      minHeight: '100vh',
      color: 'white'
    }}>
      <h1 style={{ fontSize: '36px', marginBottom: '10px' }}>Saved Jobs</h1>
      <p style={{ color: '#9ba3a3', marginBottom: '30px' }}>
        You have {savedJobs.length} saved {savedJobs.length === 1 ? 'job' : 'jobs'}
      </p>
      
      {savedJobs.length === 0 ? (
        <div style={{
          background: '#111',
          padding: '50px',
          borderRadius: '12px',
          textAlign: 'center',
          border: '1px solid #1b1b1b'
        }}>
          <p style={{ color: '#9ba3a3', marginBottom: '20px' }}>
            You haven&apos;t saved any jobs yet
          </p>
          <Link href="/jobs">
            <button style={{
              padding: '12px 24px',
              background: '#c6ff4a',
              color: 'black',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              cursor: 'pointer'
            }}>
              Browse Jobs
            </button>
          </Link>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '20px'
        }}>
          {savedJobs.map((job) => (
            <div key={job._id} style={{
              background: '#111',
              padding: '20px',
              borderRadius: '12px',
              border: '1px solid #1b1b1b'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <Link href={`/jobs/${job._id}`} style={{ textDecoration: 'none', flex: 1 }}>
                  <h3 style={{ color: 'white', fontSize: '18px', marginBottom: '5px' }}>
                    {job.title}
                  </h3>
                  <p style={{ color: '#c6ff4a', marginBottom: '5px' }}>{job.company}</p>
                  <p style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '10px' }}>
                    {job.location} • {job.jobType}
                  </p>
                  {job.salaryMin && job.salaryMax && (
                    <p style={{ color: '#9ba3a3', fontSize: '14px' }}>
                      ${job.salaryMin}k - ${job.salaryMax}k
                    </p>
                  )}
                </Link>
                <SaveJobButton jobId={job._id} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}