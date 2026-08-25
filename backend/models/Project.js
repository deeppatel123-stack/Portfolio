const mongoose = require('mongoose')

const projectSchema = new mongoose.Schema(
  {
    number: { type: Number, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    technologies: [{ type: String, trim: true }],
    year: { type: String, required: true, trim: true },
    githubUrl: { type: String, default: null },
    liveUrl: { type: String, default: null },
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Project', projectSchema)
