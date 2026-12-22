const service = require('../service/yurtpusula')
const validation = require('../middleware/yurtpusulaValidation')
const admin = require('../middleware/admin')
const rateLimit = require('../middleware/rateLimit')

// Install onto the existing routers after their objectBody middleware.
// Their existing router.param('id', validId) also applies to the PATCH route.
exports.registerPublic = router => {
  router.get('/app-pages/yurtpusula', rateLimit({ limit: 40, windowMs: 60000 }), service.publicDocument)
  router.post('/app-requests', rateLimit({ limit: 5, windowMs: 60000 }), validation.validateRequest, service.createRequest)
}
exports.registerAdmin = router => {
  router.get('/app-pages/yurtpusula', admin, service.adminDocument)
  router.put('/app-pages/yurtpusula', admin, validation.validateDocument, service.saveDocument)
  router.get('/app-requests', admin, validation.validateList, service.listRequests)
  router.patch('/app-requests/:id', admin, validation.validateStatus, service.updateRequest)
  router.delete('/app-requests/:id', admin, service.deleteRequest)
}
