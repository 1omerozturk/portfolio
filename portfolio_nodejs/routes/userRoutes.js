const express = require('express')
const {
  getPersonalInfo,
  getSocialLinks,
  getEducations,
  getExperiences,
  getContents,
  getSkills,
  getProjects,
  getCertifications,
  getHobbies,
  getLanguages,
  getReferences,
  getOnePersonalInfo,
  getOneSocialLinks,
  getOneEducations,
  getOneExperiences,
  getOneContents,
  getOneSkills,
  getOneProjects,
  getOneCertifications,
  getOneHobbies,
  getOneReferences,
  postMessage,
  getBlogs,
  getBlogById,
  getBlogsByCategory,
  searchBlogs,
} = require('../controller/userController')

const router = express.Router()
const { validId, objectBody } = require('../middleware/validation')
const rateLimit = require('../middleware/rateLimit')
router.param('id', validId)
router.use(objectBody)

router.get('/personal-info', getPersonalInfo)
router.get('/social-links', getSocialLinks)
router.get('/educations', getEducations)
router.get('/experiences', getExperiences)
router.get('/contents', getContents)
router.get('/skills', getSkills)
router.get('/projects', getProjects)
router.get('/certifications', getCertifications)
router.get('/hobbies', getHobbies)
router.get('/languages', getLanguages)
router.get('/references', getReferences)
router.get('/personal-info/:id', getOnePersonalInfo)
router.get('/social-links/:id', getOneSocialLinks)
router.get('/educations/:id', getOneEducations)
router.get('/experiences/:id', getOneExperiences)
router.get('/contents/:id', getOneContents)
router.get('/skills/:id', getOneSkills)
router.get('/projects/:id', getOneProjects)
router.get('/certifications/:id', getOneCertifications)
router.get('/hobbies/:id', getOneHobbies)
router.get('/references/:id', getOneReferences)

// Blog routes (public)
router.get('/blogs', getBlogs)
router.get('/search/blogs', searchBlogs)
router.get('/blogs/category/:category', getBlogsByCategory)
router.get('/blogs/:id', getBlogById)
const blogLikes = require('../service/blogLikes')
router.post('/blogs/:id/likes/status', rateLimit({ limit: 120, windowMs: 60000 }), blogLikes.status)
router.put('/blogs/:id/likes', rateLimit({ limit: 30, windowMs: 60000 }), blogLikes.set)

// message posting
router.post('/messages', rateLimit({ limit: 5, windowMs: 60 * 1000 }), postMessage)

require('./yurtpusulaRoutes').registerPublic(router)

module.exports = router


