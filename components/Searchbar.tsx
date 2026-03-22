'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState, useRef } from 'react'

interface Suggestion {
  type: string
  value: string
  displayName?: string
  fullName?: string
  locationType?: string
  country?: string
  lat?: string
  lon?: string
}

export default function SearchBar() {
  const router = useRouter()
  const [searchValue, setSearchValue] = useState('')
  const [locationValue, setLocationValue] = useState('')
  const [searchSuggestions, setSearchSuggestions] = useState<Suggestion[]>([])
  const [locationSuggestions, setLocationSuggestions] = useState<Suggestion[]>([])
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false)
  const [showLocationSuggestions, setShowLocationSuggestions] = useState(false)
  const [isLoadingSearch, setIsLoadingSearch] = useState(false)
  const [isLoadingLocation, setIsLoadingLocation] = useState(false)
  const [searchHighlightIndex, setSearchHighlightIndex] = useState(-1)
  const [locationHighlightIndex, setLocationHighlightIndex] = useState(-1)
  
  const searchRef = useRef<HTMLDivElement>(null)
  const locationRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    setSearchValue(params.get('search') || '')
    setLocationValue(params.get('location') || '')
  }, [])
  
  // Debounced search for suggestions
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchValue.length >= 2) {
        setIsLoadingSearch(true)
        try {
          const response = await fetch(`/api/search/suggestions?q=${encodeURIComponent(searchValue)}&type=title`)
          const data = await response.json()
          setSearchSuggestions(data.suggestions || [])
          setShowSearchSuggestions(true)
          setSearchHighlightIndex(-1)
        } catch (error) {
          console.error('Error fetching suggestions:', error)
        } finally {
          setIsLoadingSearch(false)
        }
      } else {
        setSearchSuggestions([])
        setShowSearchSuggestions(false)
        setSearchHighlightIndex(-1)
      }
    }
    
    const timeoutId = setTimeout(fetchSuggestions, 300)
    return () => clearTimeout(timeoutId)
  }, [searchValue])
  
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (locationValue.length >= 2) {
        setIsLoadingLocation(true)
        try {
          const response = await fetch(`/api/search/suggestions?q=${encodeURIComponent(locationValue)}&type=location`)
          const data = await response.json()
          setLocationSuggestions(data.suggestions || [])
          setShowLocationSuggestions(true)
          setLocationHighlightIndex(-1)
        } catch (error) {
          console.error('Error fetching suggestions:', error)
        } finally {
          setIsLoadingLocation(false)
        }
      } else {
        setLocationSuggestions([])
        setShowLocationSuggestions(false)
        setLocationHighlightIndex(-1)
      }
    }
    
    const timeoutId = setTimeout(fetchSuggestions, 300)
    return () => clearTimeout(timeoutId)
  }, [locationValue])
  
  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchSuggestions(false)
      }
      if (locationRef.current && !locationRef.current.contains(event.target as Node)) {
        setShowLocationSuggestions(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])
  
  // Keyboard navigation for search suggestions
  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (searchSuggestions.length > 0) {
        const newIndex = searchHighlightIndex < searchSuggestions.length - 1 ? searchHighlightIndex + 1 : searchHighlightIndex
        setSearchHighlightIndex(newIndex)
        const highlightedElement = document.getElementById(`search-suggestion-${newIndex}`)
        highlightedElement?.scrollIntoView({ block: 'nearest' })
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (searchSuggestions.length > 0) {
        const newIndex = searchHighlightIndex > 0 ? searchHighlightIndex - 1 : -1
        setSearchHighlightIndex(newIndex)
        if (newIndex >= 0) {
          const highlightedElement = document.getElementById(`search-suggestion-${newIndex}`)
          highlightedElement?.scrollIntoView({ block: 'nearest' })
        }
      }
    } else if (e.key === 'Enter') {
      if (searchHighlightIndex >= 0 && searchSuggestions[searchHighlightIndex]) {
        selectSearchSuggestion(searchSuggestions[searchHighlightIndex].value)
      } else {
        handleSearch()
      }
    } else if (e.key === 'Escape') {
      setShowSearchSuggestions(false)
      setSearchHighlightIndex(-1)
    }
  }
  
  // Keyboard navigation for location suggestions
  const handleLocationKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (locationSuggestions.length > 0) {
        const newIndex = locationHighlightIndex < locationSuggestions.length - 1 ? locationHighlightIndex + 1 : locationHighlightIndex
        setLocationHighlightIndex(newIndex)
        const highlightedElement = document.getElementById(`location-suggestion-${newIndex}`)
        highlightedElement?.scrollIntoView({ block: 'nearest' })
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (locationSuggestions.length > 0) {
        const newIndex = locationHighlightIndex > 0 ? locationHighlightIndex - 1 : -1
        setLocationHighlightIndex(newIndex)
        if (newIndex >= 0) {
          const highlightedElement = document.getElementById(`location-suggestion-${newIndex}`)
          highlightedElement?.scrollIntoView({ block: 'nearest' })
        }
      }
    } else if (e.key === 'Enter') {
      if (locationHighlightIndex >= 0 && locationSuggestions[locationHighlightIndex]) {
        selectLocationSuggestion(locationSuggestions[locationHighlightIndex].value)
      } else {
        handleSearch()
      }
    } else if (e.key === 'Escape') {
      setShowLocationSuggestions(false)
      setLocationHighlightIndex(-1)
    }
  }
  
  const handleSearch = () => {
    const params = new URLSearchParams(window.location.search)
    
    if (searchValue) params.set('search', searchValue)
    else params.delete('search')
    
    if (locationValue) params.set('location', locationValue)
    else params.delete('location')
    
    router.push(`/job?${params.toString()}`)
    setShowSearchSuggestions(false)
    setShowLocationSuggestions(false)
  }
  
  const selectSearchSuggestion = (suggestion: string) => {
    setSearchValue(suggestion)
    setShowSearchSuggestions(false)
    setSearchHighlightIndex(-1)
    setTimeout(() => handleSearch(), 100)
  }
  
  const selectLocationSuggestion = (suggestion: string) => {
    setLocationValue(suggestion)
    setShowLocationSuggestions(false)
    setLocationHighlightIndex(-1)
    setTimeout(() => handleSearch(), 100)
  }
  
  const getSuggestionIcon = (type: string, locationType?: string) => {
    if (type === 'location') {
      if (locationType === 'country') return '🌍'
      if (locationType === 'state') return '🏛️'
      if (locationType === 'city') return '🏙️'
      return '📍'
    }
    return '💼'
  }
  
  const highlightText = (text: string, query: string) => {
    if (!query || query.length === 0) return text
    
    const lowerText = text.toLowerCase()
    const lowerQuery = query.toLowerCase()
    const index = lowerText.indexOf(lowerQuery)
    
    if (index === -1) return text
    
    return (
      <>
        {text.substring(0, index)}
        <span style={{ color: '#c6ff4a', fontWeight: 'bold' }}>
          {text.substring(index, index + query.length)}
        </span>
        {text.substring(index + query.length)}
      </>
    )
  }

  return (
    <div style={{
      background: '#111',
      borderBottom: '1px solid #1b1b1b',
      padding: '12px 0'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        {/* Search Input with Suggestions */}
        <div ref={searchRef} style={{ flex: 1, position: 'relative' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: '#0f0f0f',
            border: '1px solid #333',
            borderRadius: '8px',
            padding: '0 12px',
            transition: 'border-color 0.2s ease'
          }}>
            <span style={{ color: '#666', marginRight: '8px' }}>🔍</span>
            <input
              type="text"
              placeholder="Job title, company, or skills"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              onFocus={() => searchValue.length >= 2 && setShowSearchSuggestions(true)}
              style={{
                width: '100%',
                padding: '12px 0',
                background: 'transparent',
                border: 'none',
                color: 'white',
                fontSize: '14px',
                outline: 'none'
              }}
            />
            {isLoadingSearch && (
              <div style={{
                width: '16px',
                height: '16px',
                border: '2px solid #333',
                borderTop: '2px solid #c6ff4a',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                marginLeft: '8px'
              }} />
            )}
          </div>
          
          {/* Search Suggestions Dropdown */}
          {showSearchSuggestions && searchSuggestions.length > 0 && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              background: '#111',
              border: '1px solid #333',
              borderRadius: '8px',
              marginTop: '4px',
              zIndex: 1000,
              maxHeight: '350px',
              overflowY: 'auto',
              boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
            }}>
              {searchSuggestions.map((suggestion, index) => (
                <div
                  key={index}
                  id={`search-suggestion-${index}`}
                  onClick={() => selectSearchSuggestion(suggestion.value)}
                  style={{
                    padding: '12px 16px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    borderBottom: index < searchSuggestions.length - 1 ? '1px solid #1b1b1b' : 'none',
                    background: searchHighlightIndex === index ? '#1a1a1a' : 'transparent',
                    transition: 'background 0.2s ease'
                  }}
                  onMouseEnter={() => setSearchHighlightIndex(index)}
                  onMouseLeave={() => setSearchHighlightIndex(-1)}
                >
                  <span style={{ fontSize: '18px' }}>{getSuggestionIcon(suggestion.type)}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: 'white', fontSize: '14px', fontWeight: '500' }}>
                      {highlightText(suggestion.value, searchValue)}
                    </div>
                    <div style={{ color: '#666', fontSize: '11px', textTransform: 'capitalize' }}>
                      Job Title
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Location Input with Suggestions */}
        <div ref={locationRef} style={{ flex: 1, position: 'relative' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: '#0f0f0f',
            border: '1px solid #333',
            borderRadius: '8px',
            padding: '0 12px'
          }}>
            <span style={{ color: '#666', marginRight: '8px' }}>📍</span>
            <input
              type="text"
              placeholder="City, country, or 'Remote'"
              value={locationValue}
              onChange={(e) => setLocationValue(e.target.value)}
              onKeyDown={handleLocationKeyDown}
              onFocus={() => locationValue.length >= 2 && setShowLocationSuggestions(true)}
              style={{
                width: '100%',
                padding: '12px 0',
                background: 'transparent',
                border: 'none',
                color: 'white',
                fontSize: '14px',
                outline: 'none'
              }}
            />
            {isLoadingLocation && (
              <div style={{
                width: '16px',
                height: '16px',
                border: '2px solid #333',
                borderTop: '2px solid #c6ff4a',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                marginLeft: '8px'
              }} />
            )}
          </div>
          
          {/* Location Suggestions Dropdown */}
          {showLocationSuggestions && locationSuggestions.length > 0 && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              background: '#111',
              border: '1px solid #333',
              borderRadius: '8px',
              marginTop: '4px',
              zIndex: 1000,
              maxHeight: '350px',
              overflowY: 'auto',
              boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
            }}>
              {locationSuggestions.map((suggestion, index) => {
                const displayText = suggestion.displayName || suggestion.value
                const queryLower = locationValue.toLowerCase()
                const textLower = displayText.toLowerCase()
                const matchIndex = textLower.indexOf(queryLower)
                
                const beforeMatch = displayText.substring(0, matchIndex)
                const match = displayText.substring(matchIndex, matchIndex + locationValue.length)
                const afterMatch = displayText.substring(matchIndex + locationValue.length)
                
                return (
                  <div
                    key={index}
                    id={`location-suggestion-${index}`}
                    onClick={() => selectLocationSuggestion(suggestion.value)}
                    style={{
                      padding: '12px 16px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      borderBottom: index < locationSuggestions.length - 1 ? '1px solid #1b1b1b' : 'none',
                      background: locationHighlightIndex === index ? '#1a1a1a' : 'transparent',
                      transition: 'background 0.2s ease'
                    }}
                    onMouseEnter={() => setLocationHighlightIndex(index)}
                    onMouseLeave={() => setLocationHighlightIndex(-1)}
                  >
                    <span style={{ fontSize: '18px' }}>
                      {getSuggestionIcon(suggestion.type, suggestion.locationType)}
                    </span>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: 'white', fontSize: '14px', fontWeight: '500' }}>
                        {beforeMatch}
                        {match && <span style={{ color: '#c6ff4a', fontWeight: 'bold' }}>{match}</span>}
                        {afterMatch}
                      </div>
                      <div style={{ color: '#666', fontSize: '11px', textTransform: 'capitalize' }}>
                        {suggestion.locationType === 'country' ? 'Country' : 
                         suggestion.locationType === 'state' ? 'State/Region' :
                         suggestion.locationType === 'city' ? 'City' : 'Location'}
                        {suggestion.country && suggestion.locationType !== 'country' && ` • ${suggestion.country}`}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Search Button */}
        <button 
          onClick={handleSearch}
          style={{
            padding: '12px 24px',
            background: '#c6ff4a',
            color: 'black',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#d8ff75'
            e.currentTarget.style.transform = 'translateY(-1px)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#c6ff4a'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
        >
          Search
        </button>
      </div>
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}