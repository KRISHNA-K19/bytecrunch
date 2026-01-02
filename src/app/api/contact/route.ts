import { NextResponse } from 'next/server';

// Optional integrations: SendGrid (email) and Supabase (store messages).

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    // Send email via SendGrid if configured
    try {
      const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
      const CONTACT_EMAIL = process.env.CONTACT_EMAIL || 'hello@bytecrunch.com';

      if (SENDGRID_API_KEY) {
        const sgMail = await import('@sendgrid/mail');
        sgMail.default.setApiKey(SENDGRID_API_KEY);
        await sgMail.default.send({
          to: CONTACT_EMAIL,
          from: CONTACT_EMAIL,
          subject: `New contact: ${name}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        });
      }
    } catch (err) {
      console.error('SendGrid error:', err);
      // don't fail the whole request if email fails
    }

    // Store in Supabase if configured
    try {
      const SUPABASE_URL = process.env.SUPABASE_URL;
      const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

      if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY) {
        const { createClient } = await import('@supabase/supabase-js');
        const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
        await supabase.from('messages').insert([{ name, email, message }]);
      }
    } catch (err) {
      console.error('Supabase error:', err);
      // ignore and continue
    }

    console.log('Contact message received:', { name, email });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Error in /api/contact:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
