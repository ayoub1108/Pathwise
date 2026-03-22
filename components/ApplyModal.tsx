'use client'

import { useState, useEffect } from 'react'
import { useUser } from '@clerk/nextjs'

interface Question {
  question: string
  type: string
  placeholder?: string
}

interface ApplyModalProps {
  jobId: string
  jobTitle: string
  company: string
  onClose: () => void
  onSuccess: () => void
}

export default function ApplyModal({ jobId, jobTitle, company, onClose, onSuccess }: ApplyModalProps) {
  const { user } = useUser()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 3
  
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: user?.fullName || '',
    email: user?.primaryEmailAddress?.emailAddress || '',
    phone: '',
    location: '',
    
    // Professional Information
    currentCompany: '',
    currentTitle: '',
    yearsOfExperience: '',
    linkedinUrl: '',
    portfolioUrl: '',
    
    // Application Materials
    coverLetter: '',
    resume: null as File | null,
    additionalDocs: null as File | null,
    
    // Availability
    startDate: '',
    noticePeriod: '',
    willingToRelocate: false,
    remoteOnly: false,
    
    // How did you hear about us?
    source: ''
  })
  
  const [customAnswers, setCustomAnswers] = useState<Record<string, string>>({})
  const [questions, setQuestions] = useState<Question[]>([])
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(true)

  // Fetch custom questions for this job
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
const response = await fetch(`/api/job/details/${jobId}/questions`)       
 const data = await response.json()
        setQuestions(data.questions || [])
      } catch (error) {
        console.error('Error fetching questions:', error)
      } finally {
        setIsLoadingQuestions(false)
      }
    }
    fetchQuestions()
  }, [jobId])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'resume' | 'additionalDocs') => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, [field]: e.target.files[0] })
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked
      setFormData({ ...formData, [name]: checked })
    } else {
      setFormData({ ...formData, [name]: value })
    }
  }

  const handleAnswerChange = (question: string, answer: string) => {
    setCustomAnswers(prev => ({ ...prev, [question]: answer }))
  }

  const uploadFile = async (file: File): Promise<string> => {
  const formData = new FormData()
  formData.append('file', file)
  
  const response = await fetch('/api/upload', {
    method: 'POST',
    body: formData
  })
  
  const data = await response.json()
  return data.assetId  // Return the asset ID, not the URL
}

  const nextStep = () => {
    if (currentStep < totalSteps) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const validateStep = (): boolean => {
    if (currentStep === 1) {
      if (!formData.fullName || !formData.email || !formData.phone) {
        alert('Please fill in all required fields')
        return false
      }
      if (!formData.email.includes('@')) {
        alert('Please enter a valid email address')
        return false
      }
    }
    if (currentStep === 3) {
      if (!formData.resume) {
        alert('Please upload your resume')
        return false
      }
      if (!formData.coverLetter.trim()) {
        alert('Please write a cover letter')
        return false
      }
    }
    return true
  }
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  
  if (!validateStep()) return

  setIsSubmitting(true)

  try {
    // Upload files
    const resumeUrl = await uploadFile(formData.resume!)
    let additionalDocsUrl = null
    if (formData.additionalDocs) {
      additionalDocsUrl = await uploadFile(formData.additionalDocs)
    }

    // Format answers
    const answers = [
      ...questions.map(q => ({
        question: q.question,
        answer: customAnswers[q.question] || ''
      })).filter(a => a.answer),
      {
        question: 'Current Company',
        answer: formData.currentCompany
      },
      {
        question: 'Current Title',
        answer: formData.currentTitle
      },
      {
        question: 'Years of Experience',
        answer: formData.yearsOfExperience
      },
      {
        question: 'LinkedIn Profile',
        answer: formData.linkedinUrl
      },
      {
        question: 'Portfolio URL',
        answer: formData.portfolioUrl
      },
      {
        question: 'Expected Start Date',
        answer: formData.startDate
      },
      {
        question: 'Notice Period',
        answer: formData.noticePeriod
      },
      {
        question: 'Willing to Relocate',
        answer: formData.willingToRelocate ? 'Yes' : 'No'
      },
      {
        question: 'Remote Only',
        answer: formData.remoteOnly ? 'Yes' : 'No'
      },
      {
        question: 'How did you hear about us?',
        answer: formData.source
      }
    ].filter(a => a.answer)

    // Submit application
    const response = await fetch('/api/application', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jobId,
        coverLetter: formData.coverLetter,
        cvUrl: resumeUrl,
        additionalDocsUrl,
        answers,
        applicantName: formData.fullName,
        applicantEmail: formData.email,
        applicantPhone: formData.phone,
        applicantLocation: formData.location
      })
    })

    const data = await response.json()

    if (response.ok) {
      onSuccess()
    } else {
      alert(data.error || 'Something went wrong')
    }
  } catch (error) {
    console.error('Error submitting application:', error)
    alert('Failed to submit application')
  } finally {
    setIsSubmitting(false)
  }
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
        width: '700px',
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
              Apply for {jobTitle}
            </h2>
            <p style={{ color: '#9ba3a3', fontSize: '14px' }}>{company}</p>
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

        {/* Progress Bar */}
        <div style={{
          padding: '16px 24px',
          background: '#0f0f0f',
          borderBottom: '1px solid #333'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '8px'
          }}>
            <span style={{ color: currentStep >= 1 ? '#c6ff4a' : '#666', fontSize: '13px' }}>📋 Personal Info</span>
            <span style={{ color: currentStep >= 2 ? '#c6ff4a' : '#666', fontSize: '13px' }}>💼 Professional</span>
            <span style={{ color: currentStep >= 3 ? '#c6ff4a' : '#666', fontSize: '13px' }}>📎 Application</span>
          </div>
          <div style={{
            height: '4px',
            background: '#333',
            borderRadius: '2px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              width: `${(currentStep / totalSteps) * 100}%`,
              background: '#c6ff4a',
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ padding: '24px' }}>
          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <div>
              <h3 style={{ color: '#c6ff4a', fontSize: '18px', marginBottom: '20px' }}>
                Personal Information
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                    Full Name <span style={{ color: '#c6ff4a' }}>*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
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
                    Email <span style={{ color: '#c6ff4a' }}>*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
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
                    Phone <span style={{ color: '#c6ff4a' }}>*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 123-4567"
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
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="City, Country"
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
            </div>
          )}

          {/* Step 2: Professional Information */}
          {currentStep === 2 && (
            <div>
              <h3 style={{ color: '#c6ff4a', fontSize: '18px', marginBottom: '20px' }}>
                Professional Information
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                    Current Company
                  </label>
                  <input
                    type="text"
                    name="currentCompany"
                    value={formData.currentCompany}
                    onChange={handleInputChange}
                    placeholder="e.g., Google"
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
                    Current Title
                  </label>
                  <input
                    type="text"
                    name="currentTitle"
                    value={formData.currentTitle}
                    onChange={handleInputChange}
                    placeholder="e.g., Senior Developer"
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

              <div style={{ marginBottom: '16px' }}>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  Years of Experience
                </label>
                <select
                  name="yearsOfExperience"
                  value={formData.yearsOfExperience}
                  onChange={handleInputChange}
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
                  <option value="">Select...</option>
                  <option value="0-1">Less than 1 year</option>
                  <option value="1-3">1-3 years</option>
                  <option value="3-5">3-5 years</option>
                  <option value="5-8">5-8 years</option>
                  <option value="8-12">8-12 years</option>
                  <option value="12+">12+ years</option>
                </select>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  LinkedIn Profile URL
                </label>
                <input
                  type="url"
                  name="linkedinUrl"
                  value={formData.linkedinUrl}
                  onChange={handleInputChange}
                  placeholder="https://linkedin.com/in/username"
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
                  Portfolio/Website URL
                </label>
                <input
                  type="url"
                  name="portfolioUrl"
                  value={formData.portfolioUrl}
                  onChange={handleInputChange}
                  placeholder="https://yourportfolio.com"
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

              {/* Custom Questions */}
              {questions.length > 0 && (
                <div style={{ marginTop: '24px' }}>
                  <h4 style={{ color: '#c6ff4a', fontSize: '16px', marginBottom: '16px' }}>
                    Additional Questions
                  </h4>
                  {questions.map((q, index) => (
                    <div key={index} style={{ marginBottom: '16px' }}>
                      <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                        {q.question}
                      </label>
                      {q.type === 'textarea' ? (
                        <textarea
                          value={customAnswers[q.question] || ''}
                          onChange={(e) => handleAnswerChange(q.question, e.target.value)}
                          placeholder={q.placeholder || 'Your answer...'}
                          rows={3}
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
                      ) : q.type === 'boolean' ? (
                        <select
                          value={customAnswers[q.question] || ''}
                          onChange={(e) => handleAnswerChange(q.question, e.target.value)}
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
                          <option value="">Select...</option>
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                        </select>
                      ) : (
                        <input
                          type="text"
                          value={customAnswers[q.question] || ''}
                          onChange={(e) => handleAnswerChange(q.question, e.target.value)}
                          placeholder={q.placeholder || 'Your answer...'}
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
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 3: Application Materials */}
          {currentStep === 3 && (
            <div>
              <h3 style={{ color: '#c6ff4a', fontSize: '18px', marginBottom: '20px' }}>
                Application Materials
              </h3>

              {/* Cover Letter */}
              <div style={{ marginBottom: '24px' }}>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  Cover Letter <span style={{ color: '#c6ff4a' }}>*</span>
                </label>
                <textarea
                  name="coverLetter"
                  value={formData.coverLetter}
                  onChange={handleInputChange}
                  placeholder="Tell us why you're interested in this position and why you'd be a great fit..."
                  rows={6}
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

              {/* Resume Upload */}
              <div style={{ marginBottom: '24px' }}>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  Resume/CV <span style={{ color: '#c6ff4a' }}>*</span>
                </label>
                <div style={{
                  border: '2px dashed #333',
                  borderRadius: '8px',
                  padding: '20px',
                  textAlign: 'center',
                  background: '#0f0f0f'
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  const file = e.dataTransfer.files[0]
                  if (file && (file.type === 'application/pdf' || file.type.includes('word'))) {
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    handleFileChange({ target: { files: [file] } } as any, 'resume')
                  }
                }}>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => handleFileChange(e, 'resume')}
                    style={{ display: 'none' }}
                    id="resume-upload"
                  />
                  <label htmlFor="resume-upload" style={{ cursor: 'pointer' }}>
                    {formData.resume ? (
                      <div style={{ color: '#c6ff4a' }}>
                        📄 {formData.resume.name}
                      </div>
                    ) : (
                      <div>
                        <div style={{ fontSize: '32px', marginBottom: '8px' }}>📎</div>
                        <div style={{ color: '#9ba3a3', marginBottom: '4px' }}>
                          Click to upload or drag and drop
                        </div>
                        <div style={{ color: '#666', fontSize: '12px' }}>
                          PDF, DOC, DOCX (Max 5MB)
                        </div>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              {/* Additional Documents */}
              <div style={{ marginBottom: '24px' }}>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  Additional Documents (Optional)
                </label>
                <div style={{
                  border: '2px dashed #333',
                  borderRadius: '8px',
                  padding: '20px',
                  textAlign: 'center',
                  background: '#0f0f0f'
                }}>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.jpg,.png"
                    onChange={(e) => handleFileChange(e, 'additionalDocs')}
                    style={{ display: 'none' }}
                    id="additional-upload"
                  />
                  <label htmlFor="additional-upload" style={{ cursor: 'pointer' }}>
                    {formData.additionalDocs ? (
                      <div style={{ color: '#c6ff4a' }}>
                        📎 {formData.additionalDocs.name}
                      </div>
                    ) : (
                      <div>
                        <div style={{ fontSize: '32px', marginBottom: '8px' }}>📎</div>
                        <div style={{ color: '#9ba3a3', marginBottom: '4px' }}>
                          Portfolio, certificates, or other documents
                        </div>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              {/* Availability */}
              <div style={{
                background: '#0f0f0f',
                borderRadius: '8px',
                padding: '20px',
                border: '1px solid #333',
                marginBottom: '16px'
              }}>
                <h4 style={{ color: '#c6ff4a', fontSize: '16px', marginBottom: '16px' }}>
                  Availability Preferences
                </h4>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                      Earliest Start Date
                    </label>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleInputChange}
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
                      Notice Period
                    </label>
                    <select
                      name="noticePeriod"
                      value={formData.noticePeriod}
                      onChange={handleInputChange}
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
                      <option value="">Select...</option>
                      <option value="immediate">Immediate</option>
                      <option value="1week">1 week</option>
                      <option value="2weeks">2 weeks</option>
                      <option value="1month">1 month</option>
                      <option value="2months">2 months</option>
                      <option value="3months">3 months+</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '20px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      name="willingToRelocate"
                      checked={formData.willingToRelocate}
                      onChange={handleInputChange}
                      style={{ width: '16px', height: '16px' }}
                    />
                    <span style={{ color: '#9ba3a3', fontSize: '14px' }}>Willing to relocate</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      name="remoteOnly"
                      checked={formData.remoteOnly}
                      onChange={handleInputChange}
                      style={{ width: '16px', height: '16px' }}
                    />
                    <span style={{ color: '#9ba3a3', fontSize: '14px' }}>Remote only</span>
                  </label>
                </div>
              </div>

              {/* How did you hear about us? */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  How did you hear about this position?
                </label>
                <select
                  name="source"
                  value={formData.source}
                  onChange={handleInputChange}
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
                  <option value="">Select...</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="indeed">Indeed</option>
                  <option value="company">Company Website</option>
                  <option value="referral">Referral</option>
                  <option value="social">Social Media</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '32px',
            paddingTop: '24px',
            borderTop: '1px solid #333'
          }}>
            <button
              type="button"
              onClick={prevStep}
              disabled={currentStep === 1}
              style={{
                padding: '12px 24px',
                background: 'transparent',
                color: currentStep === 1 ? '#666' : 'white',
                border: '1px solid #333',
                borderRadius: '8px',
                fontSize: '14px',
                cursor: currentStep === 1 ? 'not-allowed' : 'pointer'
              }}
            >
              ← Previous
            </button>
            
            {currentStep < totalSteps ? (
              <button
                type="button"
                onClick={() => {
                  if (validateStep()) nextStep()
                }}
                style={{
                  padding: '12px 32px',
                  background: '#c6ff4a',
                  color: 'black',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Next →
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  padding: '12px 32px',
                  background: isSubmitting ? '#666' : '#c6ff4a',
                  color: isSubmitting ? '#999' : 'black',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer'
                }}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}