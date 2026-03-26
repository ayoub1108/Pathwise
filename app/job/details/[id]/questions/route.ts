import { client } from '../../../../../sanity/lib/sanity'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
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