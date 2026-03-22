import { NextResponse } from 'next/server'
import { client } from '../../../sanity/lib/sanity'

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    
    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Upload to Sanity
    const asset = await client.assets.upload('file', buffer, {
      filename: file.name,
      contentType: file.type
    })

    // Return ONLY the asset ID, not the URL
    return NextResponse.json({ 
      assetId: asset._id  // This is what Sanity needs for references
    })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
  }
}