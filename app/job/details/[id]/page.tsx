'use client'

import { client } from '../../../../sanity/lib/sanity'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { useState, useEffect } from 'react'
import ApplyModal from '../../../../components/ApplyModal'

// Define types for Sanity block content
interface BlockChild {
  text: string
  _type?: string
  marks?: string[]
}

interface Block {
  _type: string
  _key?: string
  children?: BlockChild[]
  style?: string
}

// Define types for the job data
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
  description: Block[] | string
  skills?: string[]
  category?: {
    name: string
    icon?: string
    color?: string
  }
  postedBy?: {
    firstName: string
    lastName: string
    profileImage?: {
      asset: {
        _ref: string
      }
    }
  }
  applicationsCount?: number
  createdAt: string
}

async function getJob(id: string): Promise<Job | null> {
  const query = `*[_type == "job" && _id == $id][0] {
    _id,
    title,
    company,
    location,
    salaryMin,
    salaryMax,
    jobType,
    workStyle,
    experienceLevel,
    description,
    skills,
    category-> {
      name,
      icon,
      color
    },
    postedBy-> {
      firstName,
      lastName,
      profileImage
    },
    "applicationsCount": count(*[_type == "application" && references(^._id)]),
    createdAt
  }`
  
  try {
    return await client.fetch(query, { id })
  } catch (error) {
    console.error('Error fetching job:', error)
    return null
  }
}

export default function JobDetailsPage({ 
  params 
}: { 
  params: Promise<{ id: string }>
}) {
  const [job, setJob] = useState<Job | null>(null)
  const [loading, setLoading] = useState(true)
  const [showApplyModal, setShowApplyModal] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [jobId, setJobId] = useState<string | null>(null)

  // Unwrap params
  useEffect(() => {
    const unwrapParams = async () => {
      const { id } = await params
      setJobId(id)
    }
    unwrapParams()
  }, [params])

  // Fetch job when we have the ID
  useEffect(() => {
    if (!jobId) return
    
    const fetchJob = async () => {
      const jobData = await getJob(jobId)
      setJob(jobData)
      setLoading(false)
    }
    fetchJob()
  }, [jobId])

  if (loading) {
    return (
      <div style={{
        background: '#0b0f0f',
        minHeight: '100vh',
        color: 'white',
        paddingTop: '80px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{ color: '#c6ff4a' }}>Loading...</div>
      </div>
    )
  }

  if (!job) {
    notFound()
  }

  const formatSalary = (min?: number, max?: number): string => {
    if (!min && !max) return 'Not specified'
    if (min && !max) return `$${min}k`
    if (!min && max) return `$${max}k`
    if (min && max) return `$${min}k - $${max}k`
    return 'Not specified'
  }

  const timeAgo = (date: string): string => {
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

  const renderDescription = () => {
    if (Array.isArray(job.description)) {
      return job.description.map((block: Block, index: number) => {
        if (block?._type === 'block') {
          const text = block.children?.map((child: BlockChild) => child?.text || '').join('') || ''
          return <p key={index} style={{ marginBottom: '16px', lineHeight: '1.8' }}>{text}</p>
        }
        return null
      })
    }
    return <p style={{ lineHeight: '1.8' }}>{typeof job.description === 'string' ? job.description : 'No description available'}</p>
  }

  return (
    <div style={{
      background: '#0b0f0f',
      minHeight: '100vh',
      color: 'white',
      paddingTop: '80px',
      position: 'relative'
    }}>
      {/* Success Toast */}
      {showSuccess && (
        <div style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          background: '#c6ff4a',
          color: 'black',
          padding: '16px 24px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(198, 255, 74, 0.3)',
          zIndex: 1001,
          animation: 'slideIn 0.3s ease'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '24px' }}>✅</span>
            <div>
              <div style={{ fontWeight: '600', marginBottom: '4px' }}>Application Submitted!</div>
              <div style={{ fontSize: '14px', opacity: 0.8 }}>Your application has been sent successfully.</div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>

      {/* Back Button */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '20px 20px 0'
      }}>
        <Link 
          href="/job" 
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: '#9ba3a3',
            textDecoration: 'none',
            fontSize: '14px',
            padding: '8px 16px',
            background: '#111',
            border: '1px solid #333',
            borderRadius: '8px',
            transition: 'all 0.2s ease'
          }}
        >
          <span>←</span>
          <span>Back to Jobs</span>
        </Link>
      </div>

      {/* Main Content */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '20px'
      }}>
        {/* Job Header Card */}
        <div style={{
          background: '#111',
          border: '1px solid #1b1b1b',
          borderRadius: '16px',
          padding: '32px',
          marginBottom: '24px'
        }}>
          <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
            {/* Company Logo */}
            <div style={{
              width: '80px',
              height: '80px',
              background: '#0f0f0f',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid #333',
              fontSize: '32px',
              color: '#c6ff4a'
            }}>
              {job.company?.charAt(0).toUpperCase()}
            </div>

            {/* Title and Company */}
            <div style={{ flex: 1 }}>
              <h1 style={{
                fontSize: '32px',
                fontWeight: '700',
                color: 'white',
                marginBottom: '8px'
              }}>
                {job.title}
              </h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '8px' }}>
                <span style={{ color: '#c6ff4a', fontSize: '18px', fontWeight: '500' }}>
                  {job.company}
                </span>
                <span style={{ color: '#9ba3a3' }}>•</span>
                <span style={{ color: '#9ba3a3' }}>{job.location}</span>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <span style={{
                  padding: '4px 12px',
                  background: '#0f0f0f',
                  border: '1px solid #333',
                  borderRadius: '20px',
                  fontSize: '13px',
                  color: '#9ba3a3'
                }}>
                  {job.jobType}
                </span>
                <span style={{
                  padding: '4px 12px',
                  background: '#0f0f0f',
                  border: '1px solid #333',
                  borderRadius: '20px',
                  fontSize: '13px',
                  color: '#9ba3a3'
                }}>
                  {job.workStyle}
                </span>
                {job.experienceLevel && (
                  <span style={{
                    padding: '4px 12px',
                    background: '#0f0f0f',
                    border: '1px solid #333',
                    borderRadius: '20px',
                    fontSize: '13px',
                    color: '#9ba3a3'
                  }}>
                    {job.experienceLevel}
                  </span>
                )}
                {job.category && (
                  <span style={{
                    padding: '4px 12px',
                    background: '#0f0f0f',
                    border: '1px solid #333',
                    borderRadius: '20px',
                    fontSize: '13px',
                    color: '#9ba3a3'
                  }}>
                    {job.category.icon} {job.category.name}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Job Meta Info Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '24px',
            paddingTop: '24px',
            borderTop: '1px solid #1b1b1b'
          }}>
            <div>
              <div style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '4px' }}>💰 Salary</div>
              <div style={{ fontSize: '18px', fontWeight: '600', color: '#c6ff4a' }}>
                {formatSalary(job.salaryMin, job.salaryMax)}
              </div>
            </div>
            <div>
              <div style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '4px' }}>📅 Posted</div>
              <div style={{ fontSize: '18px', fontWeight: '600' }}>{timeAgo(job.createdAt)}</div>
            </div>
            <div>
              <div style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '4px' }}>👥 Applicants</div>
              <div style={{ fontSize: '18px', fontWeight: '600' }}>{job.applicationsCount || 0}</div>
            </div>
            <div>
              <div style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '4px' }}>📍 Location</div>
              <div style={{ fontSize: '18px', fontWeight: '600' }}>{job.location}</div>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '24px'
        }}>
          {/* Left Column - Job Description */}
          <div style={{
            background: '#111',
            border: '1px solid #1b1b1b',
            borderRadius: '16px',
            padding: '32px'
          }}>
            <h2 style={{
              fontSize: '24px',
              fontWeight: '600',
              color: '#c6ff4a',
              marginBottom: '24px',
              borderBottom: '1px solid #333',
              paddingBottom: '16px'
            }}>
              📋 Job Description
            </h2>
            
            {/* Description */}
            <div style={{
              color: '#e0e0e0',
              fontSize: '16px'
            }}>
              {renderDescription()}
            </div>

            {/* Skills */}
            {job.skills && job.skills.length > 0 && (
              <>
                <h2 style={{
                  fontSize: '24px',
                  fontWeight: '600',
                  color: '#c6ff4a',
                  marginTop: '40px',
                  marginBottom: '24px',
                  borderBottom: '1px solid #333',
                  paddingBottom: '16px'
                }}>
                  🛠️ Required Skills
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  {job.skills.map((skill: string, index: number) => (
                    <span key={index} style={{
                      padding: '8px 16px',
                      background: '#0f0f0f',
                      border: '1px solid #333',
                      borderRadius: '8px',
                      fontSize: '14px',
                      color: '#9ba3a3'
                    }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Right Column - Company Info & Actions */}
          <div>
            {/* Company Card */}
            <div style={{
              background: '#111',
              border: '1px solid #1b1b1b',
              borderRadius: '16px',
              padding: '24px',
              marginBottom: '24px'
            }}>
              <h2 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#c6ff4a',
                marginBottom: '20px',
                borderBottom: '1px solid #333',
                paddingBottom: '12px'
              }}>
                🏢 About the Company
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  background: '#0f0f0f',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid #333',
                  fontSize: '28px',
                  color: '#c6ff4a'
                }}>
                  {job.company?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontSize: '20px', fontWeight: '600', marginBottom: '4px' }}>
                    {job.company}
                  </div>
                  <div style={{ color: '#9ba3a3', fontSize: '14px' }}>
                    {job.category?.name || 'Technology'} • {job.location}
                  </div>
                </div>
              </div>
              
              {/* Company Stats */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '16px',
                marginBottom: '20px',
                padding: '16px',
                background: '#0f0f0f',
                borderRadius: '12px',
                border: '1px solid #333'
              }}>
                <div>
                  <div style={{ color: '#9ba3a3', fontSize: '12px', marginBottom: '4px' }}>Industry</div>
                  <div style={{ fontSize: '14px', fontWeight: '500' }}>{job.category?.name || 'Technology'}</div>
                </div>
                <div>
                  <div style={{ color: '#9ba3a3', fontSize: '12px', marginBottom: '4px' }}>Founded</div>
                  <div style={{ fontSize: '14px', fontWeight: '500' }}>2020</div>
                </div>
                <div>
                  <div style={{ color: '#9ba3a3', fontSize: '12px', marginBottom: '4px' }}>Employees</div>
                  <div style={{ fontSize: '14px', fontWeight: '500' }}>50-200</div>
                </div>
                <div>
                  <div style={{ color: '#9ba3a3', fontSize: '12px', marginBottom: '4px' }}>Website</div>
                  <div style={{ fontSize: '14px', fontWeight: '500', color: '#c6ff4a' }}>company.com</div>
                </div>
              </div>
            </div>

            {/* Actions Card */}
            <div style={{
              background: '#111',
              border: '1px solid #1b1b1b',
              borderRadius: '16px',
              padding: '24px'
            }}>
              <h2 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#c6ff4a',
                marginBottom: '20px',
                borderBottom: '1px solid #333',
                paddingBottom: '12px'
              }}>
                ⚡ Actions
              </h2>
              
              {/* Apply Button */}
              <button
                onClick={() => setShowApplyModal(true)}
                style={{
                  width: '100%',
                  padding: '16px',
                  background: '#c6ff4a',
                  color: 'black',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '18px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  marginBottom: '12px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#d8ff75'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#c6ff4a'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}>
                📝 Apply for this position
              </button>
              
              <div style={{ display: 'flex', gap: '12px' }}>
                <button style={{
                  flex: 1,
                  padding: '14px',
                  background: 'transparent',
                  color: 'white',
                  border: '1px solid #333',
                  borderRadius: '10px',
                  fontSize: '15px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#1a1a1a'
                  e.currentTarget.style.borderColor = '#c6ff4a'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.borderColor = '#333'
                }}>
                  🔖 Save
                </button>

                <button style={{
                  flex: 1,
                  padding: '14px',
                  background: 'transparent',
                  color: '#ff6b6b',
                  border: '1px solid #ff6b6b',
                  borderRadius: '10px',
                  fontSize: '15px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,107,107,0.1)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent'
                }}>
                  ⚑ Report
                </button>
              </div>

              {/* Share options */}
              <div style={{
                marginTop: '20px',
                padding: '16px',
                background: '#0f0f0f',
                borderRadius: '12px',
                border: '1px solid #333'
              }}>
                <div style={{ color: '#9ba3a3', fontSize: '13px', marginBottom: '12px' }}>Share this job:</div>
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                  {['📧', '🐦', '🔗', '📘'].map((icon, i) => (
                    <button key={i} style={{
                      width: '40px',
                      height: '40px',
                      background: '#111',
                      border: '1px solid #333',
                      borderRadius: '8px',
                      color: '#9ba3a3',
                      fontSize: '18px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#c6ff4a'
                      e.currentTarget.style.color = '#c6ff4a'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#333'
                      e.currentTarget.style.color = '#9ba3a3'
                    }}>
                      {icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && jobId && (
        <ApplyModal
          jobId={jobId}
          jobTitle={job.title}
          company={job.company}
          onClose={() => setShowApplyModal(false)}
          onSuccess={() => {
            setShowApplyModal(false)
            setShowSuccess(true)
            // Refresh the page to update applicant count
            window.location.reload()
          }}
        />
      )}
    </div>
  )
}