import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const name = typeof body?.name === 'string' ? body.name.trim() : ''
    const email = typeof body?.email === 'string' ? body.email.trim() : ''
    const message = typeof body?.message === 'string' ? body.message.trim() : ''

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Please fill in your name, email, and message.' },
        { status: 400 }
      )
    }

    const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT
    if (formspreeEndpoint) {
      const upstream = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
      })

      if (!upstream.ok) {
        return NextResponse.json(
          { error: 'Unable to deliver via form provider. Please email directly.' },
          { status: 502 }
        )
      }

      return NextResponse.json({ delivered: true })
    }

    return NextResponse.json({
      delivered: false,
      fallback: 'mailto',
    })
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 })
  }
}
