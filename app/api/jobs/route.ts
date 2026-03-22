import { auth } from '@clerk/nextjs/server'
import { client } from '../../../sanity/lib/sanity'
import { NextResponse } from 'next/server'

const MAX_POSTS_PER_WEEK = 3

export async function POST(req: Request) {
  console.log('🔥 POST /api/jobs called')
  
  const { userId } = await auth()
  
  if (!userId) {
    console.log('❌ No user ID')
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  try {
    const body = await req.json()
    console.log('📦 Body:', body)
    
    const { 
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
      customQuestions,
      postedByEmail,
      postedByName
    } = body
    
    // Create job
    const job = await client.create({
      _type: 'job',
      title,
      company,
      location,
      salaryMin: salaryMin ? parseInt(salaryMin) : null,
      salaryMax: salaryMax ? parseInt(salaryMax) : null,
      jobType,
      workStyle,
      experienceLevel,
      description: [{ _type: 'block', children: [{ _type: 'span', text: description, marks: [] }] }],
      skills: skills || [],
      customQuestions: customQuestions || [],
      postedBy: userId,
      postedByEmail,
      postedByName,
      isActive: true,
      createdAt: new Date().toISOString()
    })
    
    console.log('✅ Job created:', job._id)
    
    return NextResponse.json({ 
      success: true, 
      job,
      message: 'Job posted successfully'
    })
    
  } catch (error) {
    console.error('❌ Error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}