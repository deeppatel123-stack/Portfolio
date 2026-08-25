const router = require('express').Router()
const { getProjects, getProjectById } = require('../controllers/projectController')

router.get('/', getProjects)
router.get('/:number', getProjectById)

module.exports = router
