const Contact = require('../models/Contact')
const { sendContactEmail } = require('../services/email')

exports.submitContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Name, email and message are required.'
      })
    }

    const trimName = name.trim()
    const trimEmail = email.trim().toLowerCase()
    const trimMessage = message.trim()

    if (trimName.length > 100) {
      return res.status(400).json({ success: false, message: 'Name is too long.' })
    }
    if (trimEmail.length > 150) {
      return res.status(400).json({ success: false, message: 'Email is too long.' })
    }
    if (trimMessage.length > 3000) {
      return res.status(400).json({ success: false, message: 'Message is too long.' })
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      })
    }

    await Contact.create({
      name: trimName,
      email: trimEmail,
      message: trimMessage
    })

    await sendContactEmail({
      name: trimName,
      email: trimEmail,
      message: trimMessage
    })

    res.status(201).json({
      success: true,
      message: 'Message sent successfully.'
    })
  } catch (err) {
    console.error('Contact submission error:', err.message)

    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message)
      return res.status(400).json({
        success: false,
        message: messages.join('. ')
      })
    }

    res.status(500).json({
      success: false,
      message: 'Unable to send your message right now. Please try again.'
    })
  }
}
