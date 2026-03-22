'use client'

import Link from 'next/link'
import { useState } from 'react'
import SaveJobButton from './SaveJobButton'

interface Job {
  _id: string
  title: string
  company: string
  location: string
  salaryMin?: number
  salaryMax?: number
  jobType: string
  workStyle: string
  skills?: string[]
  applicationsCount?: number
  createdAt: string
}

export default function JobCard({ job }: { job: Job }) {
  const [isHovered, setIsHovered] = useState(false)
  
  const formatSalary = (min?: number, max?: number) => {
    if (!min && !max) return null
    if (min && !max) return `$${min}k`
    if (!min && max) return `$${max}k`
    if (min && max) return `$${min}k - $${max}k`
    return null
  }
  
  const salary = formatSalary(job.salaryMin, job.salaryMax)
  
  const timeAgo = (date: string) => {
    const now = new Date()
    const past = new Date(date)
    const diffTime = Math.abs(now.getTime() - past.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0) return 'Today'
    if (diffDays === 1) return 'Yesterday'
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
    return `${Math.floor(diffDays / 30)} months ago`
  }

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: '#111',
        border: `1px solid ${isHovered ? '#c6ff4a' : '#1b1b1b'}`,
        borderRadius: '12px',
        padding: '20px',
        transition: 'all 0.2s ease',
        cursor: 'pointer'
      }}
    >
      <Link href={`/job/details/${job._id}`} style={{ textDecoration: 'none' }}>
        <div style={{ display: 'flex', gap: '16px', marginBottom: '12px' }}>
          <div style={{
            width: '56px',
            height: '56px',
            background: '#0f0f0f',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid #333',
            fontSize: '24px',
            color: '#c6ff4a'
          }}>
            {job.company?.charAt(0).toUpperCase() || '?'}
          </div>
          <div>
            <h2 style={{
              fontSize: '20px',
              fontWeight: '700',
              color: 'white',
              marginBottom: '4px'
            }}>
              {job.title}
            </h2>
            <div>
              <span style={{ color: '#c6ff4a', fontWeight: '500' }}>
                {job.company}
              </span>
              <span style={{ color: '#9ba3a3', marginLeft: '8px' }}>
                • {job.location}
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '15px' }}>
          {job.jobType && (
            <span style={{
              padding: '4px 12px',
              background: '#0f0f0f',
              border: '1px solid #333',
              borderRadius: '20px',
              fontSize: '12px',
              color: '#9ba3a3'
            }}>
              {job.jobType}
            </span>
          )}
          {job.workStyle && (
            <span style={{
              padding: '4px 12px',
              background: '#0f0f0f',
              border: '1px solid #333',
              borderRadius: '20px',
              fontSize: '12px',
              color: '#9ba3a3'
            }}>
              {job.workStyle}
            </span>
          )}
          {salary && (
            <span style={{
              padding: '4px 12px',
              background: '#0f0f0f',
              border: '1px solid #333',
              borderRadius: '20px',
              fontSize: '12px',
              color: '#9ba3a3'
            }}>
              {salary}
            </span>
          )}
        </div>

        {job.skills && job.skills.length > 0 && (
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '8px',
            marginBottom: '15px'
          }}>
            {job.skills.slice(0, 5).map((skill: string, index: number) => (
              <span key={index} style={{
                padding: '2px 8px',
                background: 'transparent',
                border: '1px solid #333',
                borderRadius: '4px',
                fontSize: '11px',
                color: '#6b7272'
              }}>
                {skill}
              </span>
            ))}
            {job.skills.length > 5 && (
              <span style={{
                padding: '2px 8px',
                fontSize: '11px',
                color: '#6b7272'
              }}>
                +{job.skills.length - 5} more
              </span>
            )}
          </div>
        )}
      </Link>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTop: '1px solid #1b1b1b',
        paddingTop: '15px',
        marginTop: '5px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ color: '#9ba3a3', fontSize: '13px' }}>
            {timeAgo(job.createdAt)}
          </span>
          <span style={{ color: '#9ba3a3', fontSize: '13px' }}>
            • {job.applicationsCount || 0} applicants
          </span>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <SaveJobButton jobId={job._id} />
          <Link href={`/job/details/${job._id}`}>
            <button style={{
              padding: '8px 20px',
              background: '#c6ff4a',
              color: 'black',
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer'
            }}>
              View Job
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}