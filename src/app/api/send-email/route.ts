import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    console.log('API route called')
    
    // Testa att läsa request body
    const body = await request.json()
    console.log('Request body:', body)

    // Validera input
    const { name, email, company, phone, message } = body

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Namn, email och meddelande är obligatoriska' },
        { status: 400 }
      )
    }

    // Använd Resend API
    const apiKey = process.env.RESEND_API_KEY || process.env.SMTP_PASSWORD
    console.log('API Key exists:', !!apiKey)

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Resend API key saknas' },
        { status: 500 }
      )
    }

    // Skicka email via Resend API
    console.log('Attempting to send email via Resend API...')
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Kod&Co <onboarding@resend.dev>',
        to: ['oliver@dronarkompaniet.se'], // Temporärt - ändra till hej@kodco.se när domänen är verifierad
        reply_to: email,
        subject: `Ny kontaktförfrågan från ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #22c55e;">Ny kontaktförfrågan från webbplatsen</h2>
            
            <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #333;">Kontaktinformation:</h3>
              <p><strong>Namn:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Företag:</strong> ${company || 'Inget företag angivet'}</p>
              <p><strong>Telefon:</strong> ${phone || 'Inget telefonnummer angivet'}</p>
            </div>
            
            <div style="background: #fff; padding: 20px; border-left: 4px solid #22c55e; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #333;">Meddelande:</h3>
              <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
            </div>
            
            <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #666; font-size: 14px;">
              <p>Skickat från kodco.se</p>
              <p>Datum: ${new Date().toLocaleString('sv-SE')}</p>
            </div>
          </div>
        `,
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('Resend API error:', response.status, errorData)
      return NextResponse.json(
        { error: 'Kunde inte skicka email', details: errorData },
        { status: 500 }
      )
    }

    const data = await response.json()
    console.log('Email sent successfully:', data)
    return NextResponse.json({ success: true, data })

  } catch (error) {
    console.error('Server error:', error)
    return NextResponse.json(
      { error: 'Ett fel uppstod', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
