'use client'

import { useState, useEffect } from 'react'
import { useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'

interface PostJobModalProps {
  onClose: () => void
  onSuccess: () => void
}

interface UserPostLimit {
  postsThisWeek: number
  remainingPosts: number
  maxPosts: number
  canPost: boolean
  nextResetDate: string
}

export default function PostJobModal({ onClose, onSuccess }: PostJobModalProps) {
  const { user, isSignedIn } = useUser()
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [postLimit, setPostLimit] = useState<UserPostLimit | null>(null)
  const [isLoadingLimit, setIsLoadingLimit] = useState(true)
  const [formData, setFormData] = useState({
    title: '',
    company: user?.fullName || '',
    location: '',
    salaryMin: '',
    salaryMax: '',
    jobType: 'full-time',
    workStyle: 'remote',
    experienceLevel: 'mid',
    description: '',
    skills: '',
    customQuestions: [] as { question: string; type: string; placeholder: string }[]
  })
  const [newQuestion, setNewQuestion] = useState({ question: '', type: 'text', placeholder: '' })
  const [showAddQuestion, setShowAddQuestion] = useState(false)

  // Check user's post limit
  useEffect(() => {
    const checkPostLimit = async () => {
      if (!isSignedIn) return
      
      try {
        const response = await fetch('/api/user/post-limit')
        const data = await response.json()
        setPostLimit(data)
      } catch (error) {
        console.error('Error checking post limit:', error)
      } finally {
        setIsLoadingLimit(false)
      }
    }
    
    checkPostLimit()
  }, [isSignedIn])

  const addQuestion = () => {
    if (newQuestion.question.trim()) {
      setFormData({
        ...formData,
        customQuestions: [...formData.customQuestions, { ...newQuestion }]
      })
      setNewQuestion({ question: '', type: 'text', placeholder: '' })
      setShowAddQuestion(false)
    }
  }

  const removeQuestion = (index: number) => {
    const updatedQuestions = [...formData.customQuestions]
    updatedQuestions.splice(index, 1)
    setFormData({ ...formData, customQuestions: updatedQuestions })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!isSignedIn) {
      alert('Please sign in to post a job')
      return
    }
    
    if (!postLimit?.canPost) {
      alert(`You've reached your weekly post limit (${postLimit?.maxPosts} posts per week). You can post again on ${new Date(postLimit?.nextResetDate || '').toLocaleDateString()}`)
      return
    }
    
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          salaryMin: formData.salaryMin ? parseInt(formData.salaryMin) : null,
          salaryMax: formData.salaryMax ? parseInt(formData.salaryMax) : null,
          skills: formData.skills.split(',').map(s => s.trim()).filter(s => s),
          postedBy: user?.id,
          postedByEmail: user?.primaryEmailAddress?.emailAddress,
          postedByName: user?.fullName
        })
      })

      const data = await response.json()

      if (response.ok) {
        onSuccess()
      } else {
        alert(data.error || 'Something went wrong')
      }
    } catch (error) {
      console.error('Error posting job:', error)
      alert('Failed to post job')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoadingLimit) {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.8)',
        backdropFilter: 'blur(5px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000
      }}>
        <div style={{
          background: '#111',
          borderRadius: '16px',
          padding: '40px',
          color: 'white'
        }}>
          Loading...
        </div>
      </div>
    )
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.8)',
      backdropFilter: 'blur(5px)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div style={{
        background: '#111',
        borderRadius: '16px',
        width: '800px',
        maxHeight: '90vh',
        overflow: 'auto',
        border: '1px solid #333',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)'
      }}>
        {/* Header */}
        <div style={{
          padding: '24px',
          borderBottom: '1px solid #333',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'sticky',
          top: 0,
          background: '#111',
          zIndex: 10
        }}>
          <div>
            <h2 style={{ color: '#c6ff4a', fontSize: '20px', marginBottom: '4px' }}>
              Post a New Job
            </h2>
            {postLimit && (
              <p style={{ color: '#9ba3a3', fontSize: '13px' }}>
                {postLimit.remainingPosts} of {postLimit.maxPosts} posts remaining this week
                {!postLimit.canPost && ` • Next reset: ${new Date(postLimit.nextResetDate).toLocaleDateString()}`}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#9ba3a3',
              fontSize: '24px',
              cursor: 'pointer',
              padding: '0 8px'
            }}
          >
            ×
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ padding: '24px' }}>
          {/* Basic Job Info */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ color: '#c6ff4a', fontSize: '16px', marginBottom: '16px' }}>
              Basic Information
            </h3>
            
            <div style={{ marginBottom: '16px' }}>
              <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                Job Title <span style={{ color: '#c6ff4a' }}>*</span>
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Senior Frontend Developer"
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  background: '#0f0f0f',
                  border: '1px solid #333',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '14px'
                }}
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                Company Name <span style={{ color: '#c6ff4a' }}>*</span>
              </label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Your company name"
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  background: '#0f0f0f',
                  border: '1px solid #333',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '14px'
                }}
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                Location <span style={{ color: '#c6ff4a' }}>*</span>
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g., Remote, New York, London"
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  background: '#0f0f0f',
                  border: '1px solid #333',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '14px'
                }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              <div>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  Minimum Salary (k$)
                </label>
                <input
                  type="number"
                  value={formData.salaryMin}
                  onChange={(e) => setFormData({ ...formData, salaryMin: e.target.value })}
                  placeholder="e.g., 80"
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: '#0f0f0f',
                    border: '1px solid #333',
                    borderRadius: '8px',
                    color: 'white',
                    fontSize: '14px'
                  }}
                />
              </div>
              <div>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  Maximum Salary (k$)
                </label>
                <input
                  type="number"
                  value={formData.salaryMax}
                  onChange={(e) => setFormData({ ...formData, salaryMax: e.target.value })}
                  placeholder="e.g., 120"
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: '#0f0f0f',
                    border: '1px solid #333',
                    borderRadius: '8px',
                    color: 'white',
                    fontSize: '14px'
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              <div>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  Job Type <span style={{ color: '#c6ff4a' }}>*</span>
                </label>
                <select
                  value={formData.jobType}
                  onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: '#0f0f0f',
                    border: '1px solid #333',
                    borderRadius: '8px',
                    color: 'white',
                    fontSize: '14px'
                  }}
                >
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="internship">Internship</option>
                  <option value="contract">Contract</option>
                  <option value="freelance">Freelance</option>
                </select>
              </div>
              <div>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  Work Style <span style={{ color: '#c6ff4a' }}>*</span>
                </label>
                <select
                  value={formData.workStyle}
                  onChange={(e) => setFormData({ ...formData, workStyle: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: '#0f0f0f',
                    border: '1px solid #333',
                    borderRadius: '8px',
                    color: 'white',
                    fontSize: '14px'
                  }}
                >
                  <option value="remote">Remote</option>
                  <option value="onsite">On-site</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                Experience Level
              </label>
              <select
                value={formData.experienceLevel}
                onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px',
                  background: '#0f0f0f',
                  border: '1px solid #333',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '14px'
                }}
              >
                <option value="entry">Entry Level</option>
                <option value="junior">Junior</option>
                <option value="mid">Mid Level</option>
                <option value="senior">Senior</option>
                <option value="lead">Lead</option>
                <option value="manager">Manager</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ color: '#c6ff4a', fontSize: '16px', marginBottom: '16px' }}>
              Job Description
            </h3>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the role, responsibilities, and what you're looking for..."
              rows={6}
              required
              style={{
                width: '100%',
                padding: '12px',
                background: '#0f0f0f',
                border: '1px solid #333',
                borderRadius: '8px',
                color: 'white',
                fontSize: '14px',
                fontFamily: 'inherit',
                resize: 'vertical'
              }}
            />
          </div>

          {/* Skills */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ color: '#c6ff4a', fontSize: '16px', marginBottom: '16px' }}>
              Required Skills
            </h3>
            <input
              type="text"
              value={formData.skills}
              onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
              placeholder="e.g., React, TypeScript, Node.js (comma separated)"
              style={{
                width: '100%',
                padding: '12px',
                background: '#0f0f0f',
                border: '1px solid #333',
                borderRadius: '8px',
                color: 'white',
                fontSize: '14px'
              }}
            />
            <p style={{ color: '#666', fontSize: '12px', marginTop: '8px' }}>
              Separate skills with commas
            </p>
          </div>

          {/* Custom Questions */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ color: '#c6ff4a', fontSize: '16px' }}>
                Custom Application Questions
              </h3>
              <button
                type="button"
                onClick={() => setShowAddQuestion(!showAddQuestion)}
                style={{
                  padding: '6px 12px',
                  background: '#c6ff4a',
                  color: 'black',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                + Add Question
              </button>
            </div>

            {showAddQuestion && (
              <div style={{
                background: '#0f0f0f',
                padding: '16px',
                borderRadius: '8px',
                marginBottom: '16px',
                border: '1px solid #333'
              }}>
                <div style={{ marginBottom: '12px' }}>
                  <input
                    type="text"
                    value={newQuestion.question}
                    onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })}
                    placeholder="Question text"
                    style={{
                      width: '100%',
                      padding: '10px',
                      background: '#111',
                      border: '1px solid #333',
                      borderRadius: '6px',
                      color: 'white',
                      fontSize: '14px'
                    }}
                  />
                </div>
                <div style={{ marginBottom: '12px' }}>
                  <select
                    value={newQuestion.type}
                    onChange={(e) => setNewQuestion({ ...newQuestion, type: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      background: '#111',
                      border: '1px solid #333',
                      borderRadius: '6px',
                      color: 'white',
                      fontSize: '14px'
                    }}
                  >
                    <option value="text">Short Text</option>
                    <option value="textarea">Long Text</option>
                    <option value="boolean">Yes/No</option>
                  </select>
                </div>
                <div style={{ marginBottom: '12px' }}>
                  <input
                    type="text"
                    value={newQuestion.placeholder}
                    onChange={(e) => setNewQuestion({ ...newQuestion, placeholder: e.target.value })}
                    placeholder="Placeholder (optional)"
                    style={{
                      width: '100%',
                      padding: '10px',
                      background: '#111',
                      border: '1px solid #333',
                      borderRadius: '6px',
                      color: 'white',
                      fontSize: '14px'
                    }}
                  />
                </div>
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={() => setShowAddQuestion(false)}
                    style={{
                      padding: '6px 12px',
                      background: 'transparent',
                      color: '#9ba3a3',
                      border: '1px solid #333',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={addQuestion}
                    style={{
                      padding: '6px 12px',
                      background: '#c6ff4a',
                      color: 'black',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    Add
                  </button>
                </div>
              </div>
            )}

            {formData.customQuestions.map((q, index) => (
              <div key={index} style={{
                background: '#0f0f0f',
                padding: '12px',
                borderRadius: '6px',
                marginBottom: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: '1px solid #333'
              }}>
                <div>
                  <div style={{ color: 'white', fontSize: '14px', fontWeight: '500' }}>
                    {q.question}
                  </div>
                  <div style={{ color: '#666', fontSize: '11px', marginTop: '4px' }}>
                    Type: {q.type} {q.placeholder && `• ${q.placeholder}`}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeQuestion(index)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#ff6b6b',
                    fontSize: '18px',
                    cursor: 'pointer',
                    padding: '4px 8px'
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || !postLimit?.canPost}
            style={{
              width: '100%',
              padding: '14px',
              background: isSubmitting || !postLimit?.canPost ? '#666' : '#c6ff4a',
              color: isSubmitting || !postLimit?.canPost ? '#999' : 'black',
              border: 'none',
              borderRadius: '10px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: isSubmitting || !postLimit?.canPost ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            {isSubmitting ? 'Posting...' : !postLimit?.canPost ? 'Weekly Limit Reached' : 'Post Job'}
          </button>
        </form>
      </div>
    </div>
  )
}