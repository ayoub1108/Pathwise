'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

interface Category {
  _id: string
  name: string
  icon?: string
  color?: string
}

export default function FiltersBar({ categories }: { categories: Category[] }) {
  const router = useRouter()
  const [params, setParams] = useState<URLSearchParams | null>(null)
  
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setParams(new URLSearchParams(window.location.search))
  }, [])
  
  const updateFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(window.location.search)
    
    if (value && value !== key && value !== 'Date posted' && value !== 'Experience level' && value !== 'Job type' && value !== 'Remote' && value !== 'Category') {
      newParams.set(key, value)
    } else {
      newParams.delete(key)
    }
    
    router.push(`/job?${newParams.toString()}`)
  }

  const resetAllFilters = () => {
    router.push('/job')
  }

  if (!params) {
    return <div style={{ background: '#111', borderBottom: '1px solid #1b1b1b', padding: '12px 0' }}></div>
  }

  return (
    <div style={{
      background: '#111',
      borderBottom: '1px solid #1b1b1b',
      padding: '12px 0',
      overflowX: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        flexWrap: 'wrap'
      }}>
        <span style={{ color: '#9ba3a3', fontSize: '14px', marginRight: '8px' }}>
          Filters:
        </span>

        <select 
          onChange={(e) => updateFilter('datePosted', e.target.value)}
          defaultValue={params.get('datePosted') || 'Date posted'}
          style={{
            padding: '8px 16px',
            background: '#0f0f0f',
            border: '1px solid #333',
            borderRadius: '20px',
            color: 'white',
            fontSize: '13px',
            cursor: 'pointer'
          }}
        >
          <option>Date posted</option>
          <option value="Past 24 hours">Past 24 hours</option>
          <option value="Past week">Past week</option>
          <option value="Past month">Past month</option>
        </select>

        <select 
          onChange={(e) => updateFilter('experience', e.target.value)}
          defaultValue={params.get('experience') || 'Experience level'}
          style={{
            padding: '8px 16px',
            background: '#0f0f0f',
            border: '1px solid #333',
            borderRadius: '20px',
            color: 'white',
            fontSize: '13px',
            cursor: 'pointer'
          }}
        >
          <option>Experience level</option>
          <option value="entry">Entry level</option>
          <option value="junior">Junior</option>
          <option value="mid">Mid level</option>
          <option value="senior">Senior</option>
          <option value="lead">Lead</option>
          <option value="manager">Manager</option>
        </select>

        <select 
          onChange={(e) => updateFilter('jobType', e.target.value)}
          defaultValue={params.get('jobType') || 'Job type'}
          style={{
            padding: '8px 16px',
            background: '#0f0f0f',
            border: '1px solid #333',
            borderRadius: '20px',
            color: 'white',
            fontSize: '13px',
            cursor: 'pointer'
          }}
        >
          <option>Job type</option>
          <option value="full-time">Full-time</option>
          <option value="part-time">Part-time</option>
          <option value="internship">Internship</option>
          <option value="contract">Contract</option>
          <option value="freelance">Freelance</option>
        </select>

        <select 
          onChange={(e) => updateFilter('workStyle', e.target.value)}
          defaultValue={params.get('workStyle') || 'Remote'}
          style={{
            padding: '8px 16px',
            background: '#0f0f0f',
            border: '1px solid #333',
            borderRadius: '20px',
            color: 'white',
            fontSize: '13px',
            cursor: 'pointer'
          }}
        >
          <option>Remote</option>
          <option value="remote">Remote</option>
          <option value="onsite">On-site</option>
          <option value="hybrid">Hybrid</option>
        </select>

        <select 
          onChange={(e) => updateFilter('category', e.target.value)}
          defaultValue={params.get('category') || 'Category'}
          style={{
            padding: '8px 16px',
            background: '#0f0f0f',
            border: '1px solid #333',
            borderRadius: '20px',
            color: 'white',
            fontSize: '13px',
            cursor: 'pointer'
          }}
        >
          <option>Category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat.name}>
              {cat.icon || '📁'} {cat.name}
            </option>
          ))}
        </select>

        {/* Reset Filters Button - replaces Easy Apply */}
        <button 
          onClick={resetAllFilters}
          style={{
            padding: '8px 16px',
            background: '#c6ff4a',
            border: '1px solid #333',
            borderRadius: '20px',
            color: 'black',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <span>⟲</span>
          <span>Reset Filters</span>
        </button>
      </div>
    </div>
  )
}