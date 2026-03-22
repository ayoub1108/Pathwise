import { auth } from '@clerk/nextjs/server'
import { client } from '/Users/Ayoub/Documents/Pathwise/pathwise/sanity/lib/sanity'  // Change from '@/lib/sanity'
import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  const { userId } = await auth()
  
  if (!userId) {
    return NextResponse.json({ isSaved: false })
  }
  
  const { searchParams } = new URL(req.url)
  const jobId = searchParams.get('jobId')
  
  if (!jobId) {
    return NextResponse.json({ error: 'Job ID required' }, { status: 400 })
  }
  
  try {
    const result = await client.fetch<{ isSaved: boolean }>(`
      *[_type == "user" && clerkId == $userId][0] {
        "isSaved": count((savedJobs[]->_id)[@ == $jobId]) > 0
      }
    `, { userId, jobId })
    
    return NextResponse.json({ isSaved: result?.isSaved || false })
    
  } catch (error) {
    console.error('Error checking saved status:', error)
    return NextResponse.json({ isSaved: false })
  }
}