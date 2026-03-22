/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface EditProfileModalProps {
  user: any
  onClose: () => void
  onSuccess: () => void
}

export default function EditProfileModal({ user, onClose, onSuccess }: EditProfileModalProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    headline: user?.headline || '',
    bio: user?.bio || '',
    skills: user?.skills?.join(', ') || '',
    companyName: user?.companyName || '',
    companyWebsite: user?.companyWebsite || '',
    companySize: user?.companySize || '',
    industry: user?.industry || '',
    companyDescription: user?.companyDescription || ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const skillsArray = formData.skills.split(',').map((s: string) => s.trim()).filter((s: any) => s)
      
      const updateData = user.role === 'seeker' ? {
        headline: formData.headline,
        bio: formData.bio,
        skills: skillsArray
      } : {
        companyName: formData.companyName,
        companyWebsite: formData.companyWebsite,
        companySize: formData.companySize,
        industry: formData.industry,
        companyDescription: formData.companyDescription
      }

      const response = await fetch(`/api/user/${user._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateData)
      })

      if (response.ok) {
        onSuccess()
      } else {
        const data = await response.json()
        alert(data.error || 'Something went wrong')
      }
    } catch (error) {
      console.error('Error updating profile:', error)
      alert('Failed to update profile')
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
        width: '600px',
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
          alignItems: 'center'
        }}>
          <h2 style={{ color: '#c6ff4a', fontSize: '20px' }}>
            Edit Profile
          </h2>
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
          {user.role === 'seeker' ? (
            <>
              {/* Headline */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  Professional Headline
                </label>
                <input
                  type="text"
                  value={formData.headline}
                  onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
                  placeholder="e.g., Senior Frontend Developer at Google"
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

              {/* Bio */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  Bio / About
                </label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Tell us about yourself, your experience, and what you're looking for..."
                  rows={5}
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
              <div style={{ marginBottom: '20px' }}>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  Skills (comma separated)
                </label>
                <input
                  type="text"
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  placeholder="e.g., React, TypeScript, Node.js, Python"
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
                <p style={{ color: '#666', fontSize: '12px', marginTop: '5px' }}>
                  Separate skills with commas
                </p>
              </div>
            </>
          ) : (
            <>
              {/* Company Name */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  Company Name
                </label>
                <input
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  placeholder="Your company name"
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

              {/* Company Website */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  Company Website
                </label>
                <input
                  type="url"
                  value={formData.companyWebsite}
                  onChange={(e) => setFormData({ ...formData, companyWebsite: e.target.value })}
                  placeholder="https://yourcompany.com"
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

              {/* Company Size */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  Company Size
                </label>
                <select
                  value={formData.companySize}
                  onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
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
                  <option value="">Select size...</option>
                  <option value="1-10">1-10 employees</option>
                  <option value="11-50">11-50 employees</option>
                  <option value="51-200">51-200 employees</option>
                  <option value="201-500">201-500 employees</option>
                  <option value="501-1000">501-1000 employees</option>
                  <option value="1000+">1000+ employees</option>
                </select>
              </div>

              {/* Industry */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  Industry
                </label>
                <input
                  type="text"
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  placeholder="e.g., Technology, Healthcare, Finance"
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

              {/* Company Description */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ color: '#9ba3a3', fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  Company Description
                </label>
                <textarea
                  value={formData.companyDescription}
                  onChange={(e) => setFormData({ ...formData, companyDescription: e.target.value })}
                  placeholder="Tell us about your company..."
                  rows={4}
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
            </>
          )}

          {/* Submit Button */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                flex: 1,
                padding: '12px',
                background: 'transparent',
                color: '#9ba3a3',
                border: '1px solid #333',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                flex: 1,
                padding: '12px',
                background: '#c6ff4a',
                color: 'black',
                border: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: isSubmitting ? 'not-allowed' : 'pointer'
              }}
            >
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}