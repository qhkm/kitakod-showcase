import { getCloudflareContext } from '@opennextjs/cloudflare'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Valid email is required' },
        { status: 400 }
      )
    }

    const { env } = await getCloudflareContext()
    const db = env.DB

    // Check if email already exists
    const existing = await db
      .prepare('SELECT id FROM download_leads WHERE email = ? AND source = ?')
      .bind(email.toLowerCase(), 'superutils')
      .first()

    if (existing) {
      return NextResponse.json(
        { success: true, message: 'You\'re already on the waitlist!' },
        { status: 200 }
      )
    }

    // Insert new waitlist entry
    await db
      .prepare(
        'INSERT INTO download_leads (email, source, created_at, updated_at) VALUES (?, ?, datetime(\'now\'), datetime(\'now\'))'
      )
      .bind(email.toLowerCase(), 'superutils')
      .run()

    return NextResponse.json(
      { success: true, message: 'Welcome to the waitlist!' },
      { status: 201 }
    )
  } catch (error) {
    console.error('Waitlist error:', error)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
