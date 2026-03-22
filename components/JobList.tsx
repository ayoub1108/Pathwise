'use client'

import JobCard from './JobCard'

interface Job {
  _id: string
  title: string
  company: string
  location: string
  salaryMin?: number
  salaryMax?: number
  jobType: string
  workStyle: string
  experienceLevel?: string
  description: unknown[]
  skills?: string[]
  category?: {
    name: string
    icon?: string
    color?: string
  }
  applicationsCount?: number
  createdAt: string
}

export default function JobsList({ initialJobs }: { initialJobs: Job[] }) {
  const jobs = Array.isArray(initialJobs) ? initialJobs : []

  if (jobs.length === 0) {
    return (
      <div style={{
        background: '#111',
        padding: '60px',
        borderRadius: '12px',
        textAlign: 'center',
        border: '1px solid #1b1b1b'
      }}>
        <h3 style={{ color: '#c6ff4a', marginBottom: '10px', fontSize: '18px' }}>
          No jobs found
        </h3>
        <p style={{ color: '#9ba3a3', fontSize: '14px' }}>
          Try adjusting your filters or search criteria
        </p>
      </div>
    )
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    }}>
      {jobs.map((job) => (
        <JobCard key={job._id} job={job} />
      ))}
    </div>
  )
}