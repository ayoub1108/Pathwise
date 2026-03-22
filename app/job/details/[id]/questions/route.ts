import { NextResponse } from 'next/server'
import { client } from '../../../../../sanity/lib/sanity'  // Go up 4 levels, then into sanity/lib

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params
    
    const job = await client.fetch(`
      *[_type == "job" && _id == $id][0] {
        customQuestions[] {
          question,
          type,
          placeholder
        }
      }
    `, { id })
    
    return NextResponse.json({ questions: job?.customQuestions || [] })
  } catch (error) {
    console.error('Error fetching questions:', error)
    return NextResponse.json({ error: 'Failed to fetch questions' }, { status: 500 })
  }
}