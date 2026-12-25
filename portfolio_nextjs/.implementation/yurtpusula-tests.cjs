const fs = require("node:fs"),
  path = require("node:path"),
  vm = require("node:vm"),
  assert = require("node:assert/strict");
const root = path.resolve(__dirname, "../../portfolio_nodejs");
const validation = require(path.join(root, "middleware/yurtpusulaValidation"));
const records = new Map();
let sequence = 0,
  checks = 0;
const snapshot = (id, value) => ({
  id,
  exists: value !== undefined,
  data: () => value,
});
function reference(collection, id) {
  return { collection, id, key: collection + "/" + id };
}
const db = {
  collection(name) {
    return {
      doc(id) {
        return reference(name, id || "test-" + ++sequence);
      },
      where(field, operator, value) {
        return {
          limit(max) {
            return {
              async get() {
                const docs = [...records]
                  .filter(
                    ([key, data]) =>
                      key.startsWith(name + "/") && data[field] === value,
                  )
                  .slice(0, max)
                  .map(([key, data]) => snapshot(key.split("/")[1], data));
                return { docs, size: docs.length };
              },
            };
          },
        };
      },
    };
  },
  async runTransaction(callback) {
    const writes = [];
    const transaction = {
      get: async (ref) => snapshot(ref.id, records.get(ref.key)),
      set(ref, data) {
        writes.push(() =>
          records.set(ref.key, { ...records.get(ref.key), ...data }),
        );
      },
      create(ref, data) {
        writes.push(() => {
          assert.equal(records.has(ref.key), false);
          records.set(ref.key, data);
        });
      },
      update(ref, data) {
        writes.push(() =>
          records.set(ref.key, { ...records.get(ref.key), ...data }),
        );
      },
      delete(ref) {
        writes.push(() => records.delete(ref.key));
      },
    };
    const result = await callback(transaction);
    writes.forEach((fn) => fn());
    return result;
  },
};
// Direct get is used by public/admin document reads.
const originalCollection = db.collection;
db.collection = (name) => {
  const collection = originalCollection(name);
  const originalDoc = collection.doc;
  collection.doc = (id) => {
    const ref = originalDoc(id);
    ref.get = async () => snapshot(ref.id, records.get(ref.key));
    return ref;
  };
  return collection;
};
const sandbox = {
  module: { exports: {} },
  exports: {},
  Date,
  require(name) {
    if (name === "../config/firebase") return db;
    if (name === "../middleware/yurtpusulaValidation") return validation;
    throw Error("Unexpected dependency " + name);
  },
};
vm.runInNewContext(
  fs.readFileSync(path.join(root, "service/yurtpusula.js"), "utf8"),
  sandbox,
);
const service = sandbox.module.exports;
function response() {
  return {
    statusCode: 200,
    headers: {},
    set(k, v) {
      this.headers[k] = v;
      return this;
    },
    status(value) {
      this.statusCode = value;
      return this;
    },
    json(value) {
      this.body = value;
      return this;
    },
  };
}
async function call(name, req = {}) {
  const res = response();
  await service[name](
    { params: { id: "test-1" }, user: { id: "isolated-test-admin" }, ...req },
    res,
  );
  return res;
}
function validated(fn, body, query = {}) {
  const req = { body, query };
  const res = response();
  let next = false;
  fn(req, res, () => (next = true));
  return { req, res, next };
}
function check(name, fn) {
  fn();
  checks++;
  console.log("PASS " + name);
}
(async () => {
  const page = {
    title: "Test",
    titleEn: "Test",
    content: "## Test content",
    contentEn: "## Test content",
  };
  const doc = {
    developerName: "ozturkdev",
    supportEmail: "ozturkdevv@gmail.com",
    policyVersion: "1.0",
    effectiveDate: "2026-12-22",
    requestRetentionDays: 30,
    pages: { "privacy-policy": page, "delete-account": page, support: page, "terms-of-service": page },
  };
  const legacy = { ...doc, pages: { ...doc.pages } };
  delete legacy.pages["terms-of-service"];
  check("legacy published three-page document remains readable", () => assert.ok(validation.parseDocument(legacy, true)));
  check("new publication requires terms", () => assert.equal(validation.parseDocument(legacy, true, true), null));
  check("normalized legacy blank terms remain readable", () => assert.ok(validation.parseDocument(validation.parseDocument(legacy, true), true)));
  check("complete four-page publication accepted", () => assert.ok(validation.parseDocument(doc, true, true)));
  check("blank terms rejected for new publication", () => assert.equal(validation.parseDocument({ ...doc, pages: { ...doc.pages, "terms-of-service": { ...page, content: "" } } }, true, true), null));
  check("draft initially absent", () => assert.equal(records.size, 0));
  let result = await call("publicDocument");
  check("unpublished public rejected", () =>
    assert.equal(result.statusCode, 404),
  );
  check("invalid date rejected", () =>
    assert.equal(
      validation.parseDocument({ ...doc, effectiveDate: "2026-02-30" }, true),
      null,
    ),
  );
  check("publish requires confirmations", () =>
    assert.equal(
      validated(validation.validateDocument, { ...doc, action: "publish" }).res
        .statusCode,
      400,
    ),
  );
  check("English heading requires matching body", () =>
    assert.equal(
      validation.parseDocument(
        {
          ...doc,
          pages: { ...doc.pages, support: { ...page, contentEn: "" } },
        },
        true,
      ),
      null,
    ),
  );
  let input = validated(validation.validateDocument, {
    ...doc,
    action: "save-draft",
    extra: "private",
  });
  check("draft fields allowlisted", () =>
    assert.equal("extra" in input.req.applicationPage.document, false),
  );
  await call("saveDocument", input.req);
  result = await call("publicDocument");
  check("saved draft remains private", () =>
    assert.equal(result.statusCode, 404),
  );
  input = validated(validation.validateRequest, {
    appId: "yurtpusula",
    type: "support",
    email: "tester@example.invalid",
    subject: "Test",
    message: "Isolated fixture",
  });
  result = await call("createRequest", input.req);
  check("requests require published policy", () =>
    assert.equal(result.statusCode, 409),
  );
  input = validated(validation.validateDocument, {
    ...doc,
    action: "publish",
    confirmations: {
      dataPractices: true,
      audienceReviewed: true,
      retentionReviewed: true,
    },
  });
  await call("saveDocument", input.req);
  result = await call("publicDocument");
  check("published content available", () =>
    assert.equal(result.body.policyVersion, "1.0"),
  );
  check("no private metadata in public", () =>
    assert.equal("publishedBy" in result.body, false),
  );
  input = validated(validation.validateDocument, {
    ...doc,
    policyVersion: "2.0",
    action: "save-draft",
  });
  await call("saveDocument", input.req);
  result = await call("publicDocument");
  check("later draft preserves published snapshot", () =>
    assert.equal(result.body.policyVersion, "1.0"),
  );
  check("invalid request email rejected", () =>
    assert.equal(
      validated(validation.validateRequest, {
        appId: "yurtpusula",
        type: "support",
        email: "bad",
        subject: "Test",
        message: "Test",
      }).res.statusCode,
      400,
    ),
  );
  check("unknown app rejected", () =>
    assert.equal(
      validated(validation.validateRequest, { appId: "other", type: "support" })
        .res.statusCode,
      400,
    ),
  );
  for (const type of ["support", "deletion"]) {
    input = validated(validation.validateRequest, {
      appId: "yurtpusula",
      type,
      email: "tester@example.invalid",
      subject: "Test " + type,
      message: "Isolated fixture",
      status: "resolved",
      internalNote: "injected",
    });
    result = await call("createRequest", input.req);
    check(type + " accepted without private response", () => {
      assert.equal(result.statusCode, 201);
      assert.deepEqual(Object.keys(result.body), ["received"]);
    });
  }
  const first =
    records.get("appRequests/test-2") ||
    [...records].find(([key]) => key.startsWith("appRequests/"))[1];
  check("30-day timestamp expiration", () =>
    assert.equal(first.expiresAt - first.createdAt, 30 * 86400000),
  );
  check("client cannot inject status or notes", () => {
    assert.equal(first.status, "new");
    assert.equal(first.internalNote, "");
  });
  const before = records.size;
  input = validated(validation.validateRequest, {
    appId: "yurtpusula",
    type: "support",
    website: "bot",
  });
  await call("createRequest", input.req);
  check("honeypot stores nothing", () => assert.equal(records.size, before));
  input = validated(
    validation.validateList,
    {},
    { page: "1", limit: "1", type: "deletion" },
  );
  result = await call("listRequests", input.req);
  check("filtered paginated list", () => {
    assert.equal(result.body.requests.length, 1);
    assert.equal(result.body.requests[0].type, "deletion");
    assert.equal(result.body.total, 1);
  });
  const id = result.body.requests[0].id;
  input = validated(validation.validateStatus, {
    status: "resolved",
    internalNote: "done",
  });
  result = await call("updateRequest", { ...input.req, params: { id } });
  check("status and private note saved", () => {
    assert.equal(result.body.status, "resolved");
    assert.equal(result.body.internalNote, "done");
  });
  input = validated(validation.validateStatus, { status: "new" });
  result = await call("updateRequest", { ...input.req, params: { id } });
  check("invalid backward transition blocked", () =>
    assert.equal(result.statusCode, 409),
  );
  records.set("appRequests/foreign", { appId: "other" });
  result = await call("deleteRequest", { params: { id: "foreign" } });
  check("foreign application record protected", () =>
    assert.equal(result.statusCode, 404),
  );
  result = await call("deleteRequest", { params: { id } });
  check("only requested web record deleted", () => {
    assert.equal(result.body.deleted, true);
    assert.equal(records.has("appRequests/" + id), false);
    assert.equal(records.has("appPages/yurtpusula"), true);
  });
  const routes = [],
    adminMarker = () => {};
  const routeSandbox = {
    exports: {},
    require(name) {
      if (name === "../service/yurtpusula") return service;
      if (name === "../middleware/yurtpusulaValidation") return validation;
      if (name === "../middleware/admin") return adminMarker;
      if (name === "../middleware/rateLimit") return () => () => {};
      throw Error(name);
    },
  };
  vm.runInNewContext(
    fs.readFileSync(path.join(root, "routes/yurtpusulaRoutes.js"), "utf8"),
    routeSandbox,
  );
  const router = Object.fromEntries(
    ["get", "put", "post", "patch", "delete"].map((method) => [
      method,
      (url, ...handlers) => routes.push({ method, url, handlers }),
    ]),
  );
  routeSandbox.exports.registerAdmin(router);
  check("all seven admin routes require authentication first", () => {
    assert.equal(routes.length, 7);
    routes.forEach((route) => assert.equal(route.handlers[0], adminMarker));
  });
  const son = service.forApplication("son-vagon");
  let res = response();
  await son.publicDocument({}, res);
  check("Son Vagon is initially unpublished", () => assert.equal(res.statusCode, 404));
  res = response();
  await son.saveDocument({ applicationPage: {action: "publish", document: {...doc, policyVersion: "3.0"}}, user: {id:"test-admin"} }, res);
  res = response(); await service.publicDocument({}, res);
  check("publishing Son Vagon preserves YurtPusula", () => assert.equal(res.body.policyVersion, "1.0"));
  const sonRequest = validated(validation.validateRequest, {appId:"son-vagon", type:"support",email:"test@example.invalid",subject:"Son Vagon",message:"Offline help"});
  check("Son Vagon request validation accepted", () => assert.equal(sonRequest.next,true));
  res = response(); await son.createRequest(sonRequest.req,res);
  check("Son Vagon request accepted", () => assert.equal(res.statusCode,201));
  const query = validated(validation.validateList,{}, {appId:"son-vagon",page:"1",limit:"10"});
  check("request filter retains selected game", () => assert.equal(query.req.applicationQuery.appId,"son-vagon"));
  res=response(); await son.listRequests(query.req,res);
  check("Son Vagon list excludes YurtPusula", () => {assert.equal(res.body.total,1);assert.equal(res.body.requests[0].appId,"son-vagon");});
  check("unknown game still rejected", () => assert.equal(validated(validation.validateRequest,{appId:"unknown",type:"support"}).res.statusCode,400));
  console.log(
    "RESULT " + checks + " checks passed; isolated in-memory database only.",
  );
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
