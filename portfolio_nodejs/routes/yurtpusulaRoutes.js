const service = require('../service/yurtpusula');
const validation = require('../middleware/yurtpusulaValidation');
const admin = require('../middleware/admin');
const rateLimit = require('../middleware/rateLimit');
const services = Object.fromEntries(validation.APP_IDS.map(id => [id, service.forApplication(id)]));
exports.registerPublic = router => {
  for (const id of validation.APP_IDS) router.get('/app-pages/' + id, rateLimit({limit:120, windowMs:60000}), services[id].publicDocument);
  router.post('/app-requests', rateLimit({limit:5, windowMs:60000}), validation.validateRequest, (req,res) => services[req.body.appId].createRequest(req,res));
};
exports.registerAdmin = router => {
  for (const id of validation.APP_IDS) {
    router.get('/app-pages/' + id, admin, services[id].adminDocument);
    router.put('/app-pages/' + id, admin, validation.validateDocument, services[id].saveDocument);
  }
  router.get('/app-requests', admin, validation.validateList, (req,res) => services[req.applicationQuery.appId].listRequests(req,res));
  router.patch('/app-requests/:id', admin, validation.validateStatus, service.updateRequest);
  router.delete('/app-requests/:id', admin, service.deleteRequest);
};
