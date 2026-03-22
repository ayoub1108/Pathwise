import { auth } from '@clerk/nextjs/server'
import { client } from '../../../sanity/lib/sanity'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { userId } = await auth()
  
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  try {
    const body = await req.json()
    const { 
      jobId, 
      coverLetter, 
      cvUrl, 
      additionalDocsUrl,
      answers,
      applicantName, 
      applicantEmail,
      applicantPhone,
      applicantLocation
    } = body
    
    // Check if user already applied
    const existingApplication = await client.fetch(`
      *[_type == "application" && applicantId == $userId && references($jobId)][0]
    `, { userId, jobId })
    
    if (existingApplication) {
      return NextResponse.json({ error: 'You have already applied to this job' }, { status: 400 })
    }
    
    // Create application document
    const application = await client.create({
      _type: 'application',
      job: {
        _type: 'reference',
        _ref: jobId
      },
      applicantId: userId,
      applicantName,
      applicantEmail,
      applicantPhone,
      applicantLocation,
      coverLetter,
      cv: {
        _type: 'file',
        asset: {
          _type: 'reference',
          _ref: cvUrl
        }
      },
      ...(additionalDocsUrl && {
        additionalDocs: {
          _type: 'file',
          asset: {
            _type: 'reference',
            _ref: additionalDocsUrl
          }
        }
      }),
      answers: answers || [],
      status: 'pending',
      createdAt: new Date().toISOString()
    })
    
    // Increment applications count on the job
    await client
      .patch(jobId)
      .setIfMissing({ applicationsCount: 0 })
      .inc({ applicationsCount: 1 })
      .commit()
    
    return NextResponse.json({ 
      success: true, 
      application,
      message: 'Application submitted successfully'
    })
    
  } catch (error) {
    console.error('Error creating application:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(req: Request) {
  const { userId } = await auth()
  
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  const { searchParams } = new URL(req.url)
  const jobId = searchParams.get('jobId')
  
  if (jobId) {
    // Check if user applied to specific job
    const application = await client.fetch(`
      *[_type == "application" && applicantId == $userId && references($jobId)][0] {
        _id,
        status,
        createdAt
      }
    `, { userId, jobId })
    
    return NextResponse.json({ applied: !!application, application })
  } else {
    // Get all user applications with job details
    const applications = await client.fetch(`
      *[_type == "application" && applicantId == $userId] | order(createdAt desc) {
        _id,
        status,
        createdAt,
        coverLetter,
        answers,
        job-> {
          title,
          company,
          location,
          salaryMin,
          salaryMax,
          jobType
        }
      }
    `, { userId })
    
    return NextResponse.json({ applications })
  }
}