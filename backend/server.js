require('dotenv').config()
const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')
const contactRoutes = require('./routes/contactRoutes')
const projectRoutes = require('./routes/projectRoutes')
const Project = require('./models/Project')
const projectsSeedData = require('./data/projects')
const errorHandler = require('./middleware/errorHandler')

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}))
app.use(express.json({ limit: '10kb' }))

// Routes
app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'Backend is running' })
})

app.use('/api/contact', contactRoutes)
app.use('/api/projects', projectRoutes)

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' })
})

// Error handler (must be last)
app.use(errorHandler)

// Seed projects if collection is empty
const seedProjects = async () => {
  try {
    const count = await Project.countDocuments()
    if (count === 0) {
      await Project.insertMany(projectsSeedData)
      console.log('Seeded 7 projects into portfolio.projects')
    }
  } catch (err) {
    console.error('Seed error:', err.message)
  }
}

// Start server
const start = async () => {
  await connectDB()
  await seedProjects()
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`)
  })
}

start()
