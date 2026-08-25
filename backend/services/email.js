const { Resend } = require('resend')

let resend = null

const getClient = () => {
  if (!resend && process.env.RESEND_API_KEY) {
    resend = new Resend(process.env.RESEND_API_KEY)
  }
  return resend
}

const escapeHtml = (str) =>
  str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const sendContactEmail = async ({ name, email, message }) => {
  const client = getClient()
  if (!client) {
    console.warn('RESEND_API_KEY not set — skipping email notification')
    return
  }

  const from = process.env.MAIL_FROM || 'onboarding@resend.dev'
  const to = process.env.MAIL_TO || 'pateldeep2037@gmail.com'

  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeMessage = escapeHtml(message)
  const received = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })

  await client.emails.send({
    from,
    to,
    replyTo: email,
    subject: `New Portfolio Contact — ${safeName}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #1a1a1a;">
        <h2 style="margin: 0 0 16px; font-size: 18px; border-bottom: 1px solid #e5e7eb; padding-bottom: 12px;">
          New message received from the portfolio website.
        </h2>
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
          <tr>
            <td style="padding: 8px 0; font-weight: 600; width: 100px; vertical-align: top; color: #6b7280;">Name:</td>
            <td style="padding: 8px 0;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 600; vertical-align: top; color: #6b7280;">Email:</td>
            <td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #2563eb;">${safeEmail}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 600; vertical-align: top; color: #6b7280;">Received:</td>
            <td style="padding: 8px 0;">${received}</td>
          </tr>
        </table>
        <div style="background: #f9fafb; border-left: 3px solid #10b981; padding: 16px; margin: 16px 0; border-radius: 4px;">
          <p style="margin: 0 0 8px; font-weight: 600; color: #374151; font-size: 13px;">Message:</p>
          <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${safeMessage}</p>
        </div>
        <p style="font-size: 12px; color: #9ca3af; margin-top: 24px;">
          Reply directly to this email to respond to ${safeName}.
        </p>
      </div>
    `
  })
}

module.exports = { sendContactEmail }
