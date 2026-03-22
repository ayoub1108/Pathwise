import { auth } from '@clerk/nextjs/server'
import { client } from '../../../sanity/lib/sanity'
import { NextResponse } from 'next/server'

// GET saved jobs for current user
export async function GET() {
  const { userId } = await auth()
  
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  try {
    // Find user by clerkId
    const user = await client.fetch(`
      *[_type == "user" && clerkId == $userId][0] {
        _id,
        savedJobs[]-> {
          _id,
          title,
          company,
          location,
          salaryMin,
          salaryMax,
          jobType,
          workStyle,
          description,
          skills,
          category-> {
            name,
            icon,
            color
          },
          createdAt
        }
      }
    `, { userId })
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }
    
    return NextResponse.json({ savedJobs: user.savedJobs || [] })
    
  } catch (error) {
    console.error('Error fetching saved jobs:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST - Save a job
export async function POST(req: Request) {
  const { userId } = await auth()
  
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  try {
    const { jobId } = await req.json()
    
    if (!jobId) {
      return NextResponse.json({ error: 'Job ID is required' }, { status: 400 })
    }
    
    // Find user by clerkId
    const user = await client.fetch(`
      *[_type == "user" && clerkId == $userId][0] { _id }
    `, { userId })
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }
    
    // Check if job is already saved
    const currentUser = await client.fetch(`
      *[_type == "user" && _id == $userId][0] {
        "isSaved": count((savedJobs[]->_id)[@ == $jobId]) > 0
      }
    `, { userId: user._id, jobId })
    
    if (currentUser?.isSaved) {
      return NextResponse.json({ error: 'Job already saved' }, { status: 400 })
    }
    
    // Add job to saved jobs
    await client
      .patch(user._id)
      .setIfMissing({ savedJobs: [] })
      .append('savedJobs', [{ _type: 'reference', _ref: jobId }])
      .commit()
    
    return NextResponse.json({ success: true, message: 'Job saved successfully' })
    
  } catch (error) {
    console.error('Error saving job:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// DELETE - Remove a saved job
export async function DELETE(req: Request) {
  const { userId } = await auth()
  
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  try {
    const { jobId } = await req.json()
    
    if (!jobId) {
      return NextResponse.json({ error: 'Job ID is required' }, { status: 400 })
    }
    
    // Find user by clerkId
    const user = await client.fetch(`
      *[_type == "user" && clerkId == $userId][0] { _id }
    `, { userId })
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }
    
    // Remove job from saved jobs
    await client
      .patch(user._id)
      .unset([`savedJobs[_ref=="${jobId}"]`])
      .commit()
    
    return NextResponse.json({ success: true, message: 'Job removed from saved' })
    
  } catch (error) {
    console.error('Error removing saved job:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}