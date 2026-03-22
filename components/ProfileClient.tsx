'use client'

import { useState } from 'react'
import Link from 'next/link'
import { User, Application, PostedJob, Applicant } from '../types/profile'
import EditProfileModal from './EditProfileModal'

interface ProfileClientProps {
  user: User
  applications: Application[]
  postedJobs: PostedJob[]
}

export default function ProfileClient({ user, applications, postedJobs }: ProfileClientProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'applications' | 'posted'>('overview')
  const [showEditModal, setShowEditModal] = useState(false)
  const [showSuccessToast, setShowSuccessToast] = useState(false)
  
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
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#f39c12'
      case 'reviewed': return '#3498db'
      case 'interview': return '#9b59b6'
      case 'accepted': return '#2ecc71'
      case 'rejected': return '#e74c3c'
      default: return '#95a5a6'
    }
  }
  
  const getInitials = (name: string) => {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase() || '?'
  }

  return (
    <div style={{
      background: '#0b0f0f',
      minHeight: '100vh',
      color: 'white',
      paddingTop: '80px'
    }}>
      {/* Success Toast */}
      {showSuccessToast && (
        <div style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          background: '#c6ff4a',
          color: 'black',
          padding: '16px 24px',
          borderRadius: '12px',
          zIndex: 1001,
          animation: 'slideIn 0.3s ease',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '24px' }}>✅</span>
            <div>
              <div style={{ fontWeight: '600', marginBottom: '4px' }}>Profile Updated!</div>
              <div style={{ fontSize: '14px', opacity: 0.8 }}>Your changes have been saved.</div>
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

      {/* Profile Header */}
      <div style={{
        background: '#111',
        borderBottom: '1px solid #1b1b1b',
        padding: '40px 0'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px',
          display: 'flex',
          alignItems: 'center',
          gap: '32px'
        }}>
          {/* Avatar */}
          <div style={{
            width: '120px',
            height: '120px',
            background: '#0f0f0f',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '3px solid #c6ff4a',
            fontSize: '48px',
            color: '#c6ff4a',
            overflow: 'hidden'
          }}>
            {user.profileImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img 
                src={user.profileImage} 
                alt={user.firstName}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              getInitials(`${user.firstName} ${user.lastName}`)
            )}
          </div>
          
          {/* User Info */}
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '8px' }}>
                  {user.firstName} {user.lastName}
                </h1>
                <p style={{ color: '#9ba3a3', marginBottom: '8px' }}>
                  {user.email}
                </p>
                {user.headline && (
                  <p style={{ color: '#c6ff4a', fontSize: '14px' }}>
                    {user.headline}
                  </p>
                )}
              </div>
              <button
                onClick={() => setShowEditModal(true)}
                style={{
                  padding: '8px 16px',
                  background: 'transparent',
                  border: '1px solid #c6ff4a',
                  borderRadius: '8px',
                  color: '#c6ff4a',
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#c6ff4a'
                  e.currentTarget.style.color = 'black'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = '#c6ff4a'
                }}
              >
                Edit Profile
              </button>
            </div>
            <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
              <div>
                <span style={{ fontWeight: '600', fontSize: '18px' }}>{applications.length}</span>
                <span style={{ color: '#9ba3a3', fontSize: '14px', marginLeft: '4px' }}>Applications</span>
              </div>
              <div>
                <span style={{ fontWeight: '600', fontSize: '18px' }}>{postedJobs.length}</span>
                <span style={{ color: '#9ba3a3', fontSize: '14px', marginLeft: '4px' }}>Jobs Posted</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div style={{
        borderBottom: '1px solid #1b1b1b',
        background: '#111'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px',
          display: 'flex',
          gap: '32px'
        }}>
          {['overview', 'applications', 'posted'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as 'overview' | 'applications' | 'posted')}
              style={{
                padding: '16px 0',
                background: 'transparent',
                border: 'none',
                color: activeTab === tab ? '#c6ff4a' : '#9ba3a3',
                fontSize: '16px',
                fontWeight: activeTab === tab ? '600' : '400',
                cursor: 'pointer',
                borderBottom: activeTab === tab ? '2px solid #c6ff4a' : 'none',
                transition: 'all 0.2s ease'
              }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>
      
      {/* Content */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '40px 20px'
      }}>
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div>
            {user.role === 'seeker' ? (
              <>
                {user.bio && (
                  <div style={{
                    background: '#111',
                    border: '1px solid #1b1b1b',
                    borderRadius: '16px',
                    padding: '24px',
                    marginBottom: '24px'
                  }}>
                    <h2 style={{ color: '#c6ff4a', fontSize: '18px', marginBottom: '16px' }}>
                      About Me
                    </h2>
                    <p style={{ color: '#e0e0e0', lineHeight: '1.6' }}>{user.bio}</p>
                  </div>
                )}
                
                {user.skills && user.skills.length > 0 && (
                  <div style={{
                    background: '#111',
                    border: '1px solid #1b1b1b',
                    borderRadius: '16px',
                    padding: '24px'
                  }}>
                    <h2 style={{ color: '#c6ff4a', fontSize: '18px', marginBottom: '16px' }}>
                      Skills
                    </h2>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                      {user.skills.map((skill: string, index: number) => (
                        <span key={index} style={{
                          padding: '8px 16px',
                          background: '#0f0f0f',
                          border: '1px solid #333',
                          borderRadius: '20px',
                          fontSize: '14px',
                          color: '#9ba3a3'
                        }}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div style={{
                background: '#111',
                border: '1px solid #1b1b1b',
                borderRadius: '16px',
                padding: '24px'
              }}>
                <h2 style={{ color: '#c6ff4a', fontSize: '18px', marginBottom: '16px' }}>
                  Company Information
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <p style={{ color: '#9ba3a3', fontSize: '12px', marginBottom: '4px' }}>Company Name</p>
                    <p style={{ fontWeight: '500' }}>{user.companyName || 'Not set'}</p>
                  </div>
                  <div>
                    <p style={{ color: '#9ba3a3', fontSize: '12px', marginBottom: '4px' }}>Website</p>
                    <p style={{ fontWeight: '500' }}>{user.companyWebsite || 'Not set'}</p>
                  </div>
                  <div>
                    <p style={{ color: '#9ba3a3', fontSize: '12px', marginBottom: '4px' }}>Company Size</p>
                    <p style={{ fontWeight: '500' }}>{user.companySize || 'Not set'}</p>
                  </div>
                  <div>
                    <p style={{ color: '#9ba3a3', fontSize: '12px', marginBottom: '4px' }}>Industry</p>
                    <p style={{ fontWeight: '500' }}>{user.industry || 'Not set'}</p>
                  </div>
                </div>
                {user.companyDescription && (
                  <div style={{ marginTop: '16px' }}>
                    <p style={{ color: '#9ba3a3', fontSize: '12px', marginBottom: '4px' }}>Description</p>
                    <p style={{ fontSize: '14px', lineHeight: '1.5' }}>{user.companyDescription}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        
        {/* Applications Tab */}
        {activeTab === 'applications' && (
          <div>
            {applications.length === 0 ? (
              <div style={{
                background: '#111',
                border: '1px solid #1b1b1b',
                borderRadius: '16px',
                padding: '60px',
                textAlign: 'center'
              }}>
                <p style={{ color: '#9ba3a3', marginBottom: '16px' }}>
                  You haven&apos;t applied to any jobs yet
                </p>
                <Link href="/job">
                  <button style={{
                    padding: '12px 24px',
                    background: '#c6ff4a',
                    color: 'black',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer'
                  }}>
                    Browse Jobs
                  </button>
                </Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {applications.map((app) => (
                  <div key={app._id} style={{
                    background: '#111',
                    border: '1px solid #1b1b1b',
                    borderRadius: '12px',
                    padding: '20px'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <Link href={`/job/details/${app.job._id}`} style={{ textDecoration: 'none', flex: 1 }}>
                        <h3 style={{ color: 'white', fontSize: '18px', marginBottom: '4px' }}>
                          {app.job.title}
                        </h3>
                        <p style={{ color: '#c6ff4a', marginBottom: '4px' }}>{app.job.company}</p>
                        <p style={{ color: '#9ba3a3', fontSize: '14px' }}>{app.job.location}</p>
                      </Link>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{
                          padding: '4px 12px',
                          background: `${getStatusColor(app.status)}20`,
                          color: getStatusColor(app.status),
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: '500'
                        }}>
                          {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                        </span>
                        <p style={{ color: '#666', fontSize: '12px', marginTop: '8px' }}>
                          Applied {timeAgo(app.createdAt)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        
        {/* Posted Jobs Tab */}
        {activeTab === 'posted' && (
          <div>
            {postedJobs.length === 0 ? (
              <div style={{
                background: '#111',
                border: '1px solid #1b1b1b',
                borderRadius: '16px',
                padding: '60px',
                textAlign: 'center'
              }}>
                <p style={{ color: '#9ba3a3', marginBottom: '16px' }}>
                  You haven&apos;t posted any jobs yet
                </p>
                <button
                  onClick={() => {
                    const event = new CustomEvent('openPostJobModal')
                    window.dispatchEvent(event)
                  }}
                  style={{
                    padding: '12px 24px',
                    background: '#c6ff4a',
                    color: 'black',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer'
                  }}
                >
                  Post a Job
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {postedJobs.map((job) => (
                  <div key={job._id} style={{
                    background: '#111',
                    border: '1px solid #1b1b1b',
                    borderRadius: '12px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      padding: '20px',
                      borderBottom: '1px solid #1b1b1b',
                      background: '#0f0f0f'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                        <div>
                          <Link href={`/job/details/${job._id}`} style={{ textDecoration: 'none' }}>
                            <h3 style={{ color: 'white', fontSize: '18px', marginBottom: '4px' }}>
                              {job.title}
                            </h3>
                          </Link>
                          <p style={{ color: '#c6ff4a', marginBottom: '4px' }}>{job.company}</p>
                          <p style={{ color: '#9ba3a3', fontSize: '14px' }}>{job.location}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <span style={{
                            padding: '4px 12px',
                            background: '#0f0f0f',
                            border: '1px solid #333',
                            borderRadius: '20px',
                            fontSize: '12px',
                            color: '#9ba3a3'
                          }}>
                            {job.applicationsCount || 0} applicant{job.applicationsCount !== 1 ? 's' : ''}
                          </span>
                          <p style={{ color: '#666', fontSize: '12px', marginTop: '8px' }}>
                            Posted {timeAgo(job.createdAt)}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {job.applicants && job.applicants.length > 0 && (
                      <div style={{ padding: '20px' }}>
                        <h4 style={{ color: '#c6ff4a', fontSize: '14px', marginBottom: '16px' }}>
                          Applicants ({job.applicants.length})
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                          {job.applicants.map((applicant: Applicant) => (
                            <div key={applicant._id} style={{
                              background: '#0f0f0f',
                              borderRadius: '8px',
                              padding: '16px',
                              border: '1px solid #333'
                            }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                                <div>
                                  <Link href={`/profile/${applicant.applicantId}`} style={{ textDecoration: 'none' }}>
                                    <p style={{ fontWeight: '600', marginBottom: '4px', color: 'white' }}>
                                      {applicant.applicantName}
                                    </p>
                                  </Link>
                                  <p style={{ color: '#9ba3a3', fontSize: '13px' }}>{applicant.applicantEmail}</p>
                                  {applicant.applicantPhone && (
                                    <p style={{ color: '#9ba3a3', fontSize: '13px' }}>{applicant.applicantPhone}</p>
                                  )}
                                </div>
                                <span style={{
                                  padding: '4px 12px',
                                  background: `${getStatusColor(applicant.status)}20`,
                                  color: getStatusColor(applicant.status),
                                  borderRadius: '20px',
                                  fontSize: '12px'
                                }}>
                                  {applicant.status.charAt(0).toUpperCase() + applicant.status.slice(1)}
                                </span>
                              </div>
                              
                              {applicant.coverLetter && (
                                <div style={{ marginTop: '12px' }}>
                                  <p style={{ color: '#9ba3a3', fontSize: '12px', marginBottom: '4px' }}>Cover Letter</p>
                                  <p style={{ fontSize: '13px', color: '#e0e0e0', lineHeight: '1.5' }}>
                                    {applicant.coverLetter.substring(0, 200)}
                                    {applicant.coverLetter.length > 200 && '...'}
                                  </p>
                                </div>
                              )}
                              
                              <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                                {applicant.cv?.asset?.url && (
                                  <a 
                                    href={applicant.cv.asset.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    style={{
                                      padding: '6px 12px',
                                      background: 'transparent',
                                      border: '1px solid #c6ff4a',
                                      borderRadius: '6px',
                                      color: '#c6ff4a',
                                      fontSize: '12px',
                                      textDecoration: 'none',
                                      cursor: 'pointer'
                                    }}
                                  >
                                    View Resume
                                  </a>
                                )}
                                <select
                                  value={applicant.status}
                                  onChange={async (e) => {
                                    const response = await fetch(`/api/applications/${applicant._id}`, {
                                      method: 'PATCH',
                                      headers: { 'Content-Type': 'application/json' },
                                      body: JSON.stringify({ status: e.target.value })
                                    })
                                    if (response.ok) {
                                      window.location.reload()
                                    }
                                  }}
                                  style={{
                                    padding: '6px 12px',
                                    background: '#0f0f0f',
                                    border: '1px solid #333',
                                    borderRadius: '6px',
                                    color: 'white',
                                    fontSize: '12px'
                                  }}
                                >
                                  <option value="pending">Pending</option>
                                  <option value="reviewed">Reviewed</option>
                                  <option value="interview">Interview</option>
                                  <option value="accepted">Accepted</option>
                                  <option value="rejected">Rejected</option>
                                </select>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <EditProfileModal
          user={user}
          onClose={() => setShowEditModal(false)}
          onSuccess={() => {
            setShowEditModal(false)
            setShowSuccessToast(true)
            setTimeout(() => setShowSuccessToast(false), 3000)
            setTimeout(() => window.location.reload(), 2000)
          }}
        />
      )}
    </div>
  )
}