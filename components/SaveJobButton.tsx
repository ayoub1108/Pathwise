'use client'

import { useState, useEffect, useCallback } from 'react'
import { useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'

export default function SaveJobButton({ jobId }: { jobId: string }) {
  const { isSignedIn } = useUser()
  const router = useRouter()
  const [isSaved, setIsSaved] = useState(false)
  const [loading, setLoading] = useState(false)
  
  const checkIfSaved = useCallback(async () => {
    try {
      const response = await fetch(`/api/user/saved-jobs/check?jobId=${jobId}`)
      const data = await response.json()
      setIsSaved(data.isSaved)
    } catch (error) {
      console.error('Error checking saved status:', error)
    }
  }, [jobId])
  
  // Check if job is saved when component mounts
  useEffect(() => {
    if (isSignedIn && jobId) {
      checkIfSaved()
    }
  }, [isSignedIn, jobId, checkIfSaved])
  
  const handleSaveJob = async () => {
    if (!isSignedIn) {
      router.push('/sign-in')
      return
    }
    
    setLoading(true)
    
    try {
      if (isSaved) {
        // Remove from saved
        const response = await fetch('/api/user/saved-jobs', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ jobId })
        })
        
        if (response.ok) {
          setIsSaved(false)
        }
      } else {
        // Save job
        const response = await fetch('/api/user/saved-jobs', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ jobId })
        })
        
        if (response.ok) {
          setIsSaved(true)
        }
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <button
      onClick={handleSaveJob}
      disabled={loading}
      style={{
        padding: '8px 16px',
        background: 'transparent',
        color: isSaved ? '#c6ff4a' : 'white',
        border: `1px solid ${isSaved ? '#c6ff4a' : '#333'}`,
        borderRadius: '6px',
        fontSize: '14px',
        cursor: loading ? 'not-allowed' : 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        transition: 'all 0.2s'
      }}
      onMouseEnter={(e) => {
        if (!loading) {
          e.currentTarget.style.background = isSaved ? 'rgba(198, 255, 74, 0.1)' : '#1a1a1a'
        }
      }}
      onMouseLeave={(e) => {
        if (!loading) {
          e.currentTarget.style.background = 'transparent'
        }
      }}
    >
      <svg 
        width="18" 
        height="18" 
        viewBox="0 0 24 24" 
        fill={isSaved ? '#c6ff4a' : 'none'}
        stroke="currentColor" 
        strokeWidth="2"
      >
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </svg>
      {isSaved ? 'Saved' : 'Save Job'}
    </button>
  )
}