// API route for handling contact form submissions
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  try {
    const { name, email, organization, message } = req.body

    // Basic validation
    if (!name || !email || !message) {
      return res.status(400).json({ 
        message: 'Missing required fields: name, email, and message are required' 
      })
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' })
    }

    // Log the submission (in production, you'd save to database or send email)
    console.log('Contact form submission:', {
      name,
      email,
      organization: organization || 'Not provided',
      message,
      timestamp: new Date().toISOString(),
      ip: req.headers['x-forwarded-for'] || req.connection.remoteAddress
    })

    // In production, you would:
    // 1. Save to database
    // 2. Send notification email
    // 3. Send confirmation email to user
    // 4. Integrate with Formspree, EmailJS, or similar service

    /* Example Formspree integration:
    const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        organization,
        message,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to send message');
    }
    */

    res.status(200).json({ 
      message: 'Thank you for your message! We will get back to you soon.' 
    })

  } catch (error) {
    console.error('Contact form error:', error)
    res.status(500).json({ 
      message: 'Something went wrong. Please try again later.' 
    })
  }
}