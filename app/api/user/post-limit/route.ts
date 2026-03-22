import { auth } from '@clerk/nextjs/server'
import { client } from '../../../../sanity/lib/sanity'
import { NextResponse } from 'next/server'

const MAX_POSTS_PER_WEEK = 3

export async function GET() {
  const { userId } = await auth()
  
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  try {
    // Get user's posts this week
    const now = new Date()
    const startOfWeek = new Date(now)
    startOfWeek.setDate(now.getDate() - now.getDay())
    startOfWeek.setHours(0, 0, 0, 0)
    
    const endOfWeek = new Date(startOfWeek)
    endOfWeek.setDate(startOfWeek.getDate() + 7)
    
    const postsThisWeek = await client.fetch(`
      count(*[_type == "job" && postedBy == $userId && createdAt >= $startOfWeek && createdAt <= $endOfWeek])
    `, { userId, startOfWeek: startOfWeek.toISOString(), endOfWeek: endOfWeek.toISOString() })
    
    const remainingPosts = Math.max(0, MAX_POSTS_PER_WEEK - postsThisWeek)
    const canPost = postsThisWeek < MAX_POSTS_PER_WEEK
    
    // Calculate next reset date (next Monday)
    const nextResetDate = new Date(endOfWeek)
    nextResetDate.setDate(endOfWeek.getDate() + 1)
    
    return NextResponse.json({
      postsThisWeek,
      remainingPosts,
      maxPosts: MAX_POSTS_PER_WEEK,
      canPost,
      nextResetDate: nextResetDate.toISOString()
    })
    
  } catch (error) {
    console.error('Error fetching post limit:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}