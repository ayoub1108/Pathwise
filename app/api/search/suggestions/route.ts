import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const query = searchParams.get('q') || ''
  const type = searchParams.get('type') || 'all'
  
  console.log('Suggestions API called with:', { query, type })
  
  if (!query || query.length < 2) {
    return NextResponse.json({ suggestions: [] })
  }
  
  try {
    const suggestions = []
    
    // ============= LOCATION SUGGESTIONS =============
    if (type === 'location' || type === 'all') {
      try {
        console.log('Fetching locations for:', query)
        
        // Get location suggestions - this will return cities, countries, etc.
        const locationResponse = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=10&addressdetails=1&countrycodes=&accept-language=en`,
          {
            headers: {
              'User-Agent': 'Pathwise Job Platform/1.0'
            }
          }
        )
        
        if (locationResponse.ok) {
          const locations = await locationResponse.json()
          console.log('Locations found:', locations.length)
          
          // Track seen values to avoid duplicates
          const seenValues = new Map()
          
          for (let i = 0; i < locations.length; i++) {
            const loc = locations[i]
            const type = loc.type
            let locationValue = ''
            let locationType = ''
            
            // Determine what type of location this is
            if (type === 'country') {
              locationValue = loc.name
              locationType = 'country'
            } else if (type === 'state' || type === 'state_district') {
              locationValue = loc.name
              locationType = 'state'
            } else if (type === 'city' || type === 'town' || type === 'village') {
              locationValue = loc.name
              locationType = 'city'
            } else if (type === 'administrative') {
              // For administrative areas, try to get city or region
              if (loc.address?.city) locationValue = loc.address.city
              else if (loc.address?.town) locationValue = loc.address.town
              else if (loc.address?.state) locationValue = loc.address.state
              else locationValue = loc.name
              locationType = 'region'
            } else {
              locationValue = loc.name
              locationType = 'place'
            }
            
            // Add country context if available
            let countryContext = ''
            if (loc.address?.country) {
              countryContext = loc.address.country
            }
            
            // Create display name
            let displayName = locationValue
            if (countryContext && countryContext !== locationValue) {
              displayName = `${locationValue}, ${countryContext}`
            } else if (loc.display_name) {
              const parts = loc.display_name.split(',')
              if (parts.length >= 2) {
                displayName = `${parts[0].trim()}, ${parts[1].trim()}`
              } else {
                displayName = loc.display_name.substring(0, 100)
              }
            }
            
            // Avoid duplicates
            const key = `${locationValue}|${countryContext}`
            if (!seenValues.has(key)) {
              seenValues.set(key, true)
              
              suggestions.push({
                type: 'location',
                value: locationValue,
                displayName: displayName,
                fullName: loc.display_name,
                locationType: locationType,
                country: loc.address?.country,
                lat: loc.lat,
                lon: loc.lon
              })
            }
          }
        } else {
          console.log('Location API error:', locationResponse.status)
        }
      } catch (error) {
        console.error('Error fetching locations:', error)
      }
    }
    
    // ============= JOB TITLE SUGGESTIONS =============
    if (type === 'title' || type === 'all') {
      // Comprehensive job titles list
      const jobTitles = [
        // Technology
        'Software Engineer', 'Frontend Developer', 'Backend Developer',
        'Full Stack Developer', 'DevOps Engineer', 'Cloud Architect',
        'Data Scientist', 'Machine Learning Engineer', 'AI Engineer',
        'Security Engineer', 'Network Engineer', 'Database Administrator',
        'Systems Administrator', 'QA Engineer', 'Test Automation Engineer',
        'Mobile Developer', 'iOS Developer', 'Android Developer',
        'React Native Developer', 'Flutter Developer', 'Game Developer',
        
        // Design
        'UI/UX Designer', 'Product Designer', 'Graphic Designer',
        'Motion Designer', 'Web Designer', 'Illustrator',
        
        // Product & Project Management
        'Product Manager', 'Project Manager', 'Scrum Master',
        'Product Owner', 'Technical Project Manager', 'Agile Coach',
        
        // Marketing
        'Marketing Manager', 'Digital Marketing Specialist', 'SEO Specialist',
        'Content Marketing Manager', 'Social Media Manager', 'Email Marketing Specialist',
        'Growth Hacker', 'Brand Manager', 'PR Manager',
        
        // Sales
        'Sales Representative', 'Account Executive', 'Business Development Manager',
        'Sales Development Representative', 'Account Manager', 'Sales Director',
        
        // Customer Support
        'Customer Success Manager', 'Customer Support Specialist', 'Technical Support Engineer',
        'Customer Service Representative', 'Support Manager',
        
        // Human Resources
        'HR Manager', 'Recruiter', 'Talent Acquisition Specialist',
        'HR Business Partner', 'People Operations Manager', 'HR Generalist',
        
        // Finance
        'Financial Analyst', 'Accountant', 'Investment Banker',
        'Financial Manager', 'Auditor', 'Tax Specialist', 'Payroll Specialist',
        
        // Operations
        'Operations Manager', 'Supply Chain Manager', 'Logistics Coordinator',
        'Business Operations Analyst', 'Project Coordinator',
        
        // Legal
        'Legal Counsel', 'Paralegal', 'Compliance Officer', 'Contracts Manager',
        
        // Education
        'Teacher', 'Professor', 'Tutor', 'Education Coordinator',
        'Instructional Designer', 'Curriculum Developer',
        
        // Healthcare
        'Nurse', 'Doctor', 'Pharmacist', 'Physical Therapist',
        'Medical Assistant', 'Healthcare Administrator',
        
        // Hospitality
        'Hotel Manager', 'Restaurant Manager', 'Chef', 'Bartender',
        'Event Coordinator', 'Tour Guide',
        
        // Creative
        'Content Writer', 'Copywriter', 'Technical Writer',
        'Video Editor', 'Photographer', 'Animator',
        'Podcast Producer', 'Scriptwriter',
        
        // Construction & Trades
        'Construction Manager', 'Civil Engineer', 'Architect',
        'Electrician', 'Plumber', 'Carpenter', 'Welder',
        
        // Entry Level
        'Intern', 'Junior Developer', 'Graduate Trainee',
        'Entry Level Engineer', 'Junior Analyst'
      ]
      
      const queryLower = query.toLowerCase()
      const matchingTitles = []
      
      for (let i = 0; i < jobTitles.length; i++) {
        const title = jobTitles[i]
        if (title.toLowerCase().includes(queryLower)) {
          matchingTitles.push(title)
        }
      }
      
      console.log('Matching job titles:', matchingTitles.length)
      
      for (let i = 0; i < Math.min(matchingTitles.length, 5); i++) {
        suggestions.push({
          type: 'title',
          value: matchingTitles[i]
        })
      }
    }
    
    // Sort suggestions: locations first, then titles
    suggestions.sort((a, b) => {
      if (a.type === 'location' && b.type !== 'location') return -1
      if (a.type !== 'location' && b.type === 'location') return 1
      return 0
    })
    
    console.log('Total suggestions:', suggestions.length)
    return NextResponse.json({ suggestions: suggestions.slice(0, 10) })
    
  } catch (error) {
    console.error('Error in suggestions API:', error)
    return NextResponse.json({ suggestions: [] })
  }
}