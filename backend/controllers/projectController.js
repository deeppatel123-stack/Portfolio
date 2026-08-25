const Project = require('../models/Project')

exports.getProjects = async (req, res, next) => {
  try {
    const projects = await Project.find().sort({ number: 1 }).lean()

    res.json({
      success: true,
      count: projects.length,
      data: projects
    })
  } catch (err) {
    next(err)
  }
}

exports.getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findOne({ number: req.params.number }).lean()

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found.'
      })
    }

    res.json({ success: true, data: project })
  } catch (err) {
    next(err)
  }
}
