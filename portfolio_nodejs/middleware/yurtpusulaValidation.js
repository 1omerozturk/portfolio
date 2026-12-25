const APP_ID = "yurtpusula";
const APP_IDS = ["yurtpusula", "son-vagon"];
const PAGE_SLUGS = ["privacy-policy", "delete-account", "support", "terms-of-service"];
const TYPES = ["support", "deletion"];
const STATUSES = [
  "new",
  "in-progress",
  "waiting-for-user",
  "resolved",
  "closed",
];
const isObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);
const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

function text(value, max, required = false) {
  if (
    typeof value !== "string" ||
    value.length > max ||
    value.includes("\u0000")
  )
    return null;
  const result = value.trim();
  return required && !result ? null : result;
}
function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return (
    Number.isFinite(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value
  );
}
function parseDocument(input, publish = false, requireTerms = false) {
  if (!isObject(input) || !isObject(input.pages)) return null;
  const developerName = text(input.developerName, 200, publish);
  const supportEmail = text(input.supportEmail, 254, publish);
  const policyVersion = text(input.policyVersion, 40, publish);
  const effectiveDate = text(input.effectiveDate, 10, publish);
  if (
    [developerName, supportEmail, policyVersion, effectiveDate].some(
      (value) => value === null,
    )
  )
    return null;
  if (supportEmail && !emailPattern.test(supportEmail)) return null;
  if (
    policyVersion &&
    !/^\d+(?:\.\d+){0,3}(?:[-+][a-zA-Z0-9.-]+)?$/.test(policyVersion)
  )
    return null;
  if (effectiveDate && !validDate(effectiveDate)) return null;
  if (
    !Number.isInteger(input.requestRetentionDays) ||
    input.requestRetentionDays < 1 ||
    input.requestRetentionDays > 3650
  )
    return null;
  const pages = {};
  for (const slug of PAGE_SLUGS) {
    if (slug === 'terms-of-service' && input.pages[slug] === undefined && !requireTerms) {
      pages[slug] = { title: '', titleEn: '', content: '', contentEn: '' };
      continue;
    }
    if (!isObject(input.pages[slug])) return null;
    const required = publish && (slug !== 'terms-of-service' || requireTerms);
    const raw = input.pages[slug];
    const page = {
      title: text(raw.title, 200, required),
      titleEn: text(raw.titleEn, 200),
      content: text(raw.content, 100000, required),
      contentEn: text(raw.contentEn, 100000),
    };
    if (Object.values(page).some((value) => value === null)) return null;
    // An English heading without English body (or the reverse) would mislabel
    // a published document. Leave both empty to use the explicit TR fallback.
    if (publish && Boolean(page.titleEn) !== Boolean(page.contentEn))
      return null;
    pages[slug] = page;
  }
  const document = {
    developerName,
    supportEmail,
    policyVersion,
    effectiveDate,
    requestRetentionDays: input.requestRetentionDays,
    pages,
  };
  if (Buffer.byteLength(JSON.stringify(document), "utf8") > 180 * 1024)
    return null;
  return document;
}
function validateDocument(req, res, next) {
  const action = req.body?.action;
  if (!["save-draft", "publish"].includes(action))
    return res.status(400).json({ message: "Geçersiz kayıt işlemi." });
  const document = parseDocument(req.body, action === "publish", action === "publish");
  if (!document)
    return res
      .status(400)
      .json({
        message:
          "Uygulama sayfalarının alanlarını, boyutunu, sürümünü ve tarihini kontrol edin.",
      });
  const confirmations = req.body.confirmations;
  if (
    action === "publish" &&
    (!isObject(confirmations) ||
      ["dataPractices", "audienceReviewed", "retentionReviewed"].some(
        (key) => confirmations[key] !== true,
      ))
  ) {
    return res
      .status(400)
      .json({
        message:
          "Yayımlamadan önce veri uygulamaları, hedef kitle ve saklama süresini doğrulayın.",
      });
  }
  req.applicationPage = { action, document };
  next();
}
function validateRequest(req, res, next) {
  const body = req.body;
  if (!isObject(body) || !APP_IDS.includes(body.appId) || !TYPES.includes(body.type))
    return res.status(400).json({ message: "Geçersiz uygulama talebi." });
  const website = body.website === undefined ? "" : text(body.website, 300);
  if (website === null)
    return res.status(400).json({ message: "Talep alanlarını kontrol edin." });
  // A filled trap gets the same generic result without storing any data.
  if (website) {
    req.applicationRequest = { honeypot: true };
    return next();
  }
  const email = text(body.email, 254, true);
  const subject = text(body.subject, 200, true);
  const message = text(body.message, 10000, true);
  const appVersion =
    body.appVersion === undefined ? "" : text(body.appVersion, 50);
  if (
    [email, subject, message, appVersion].some((value) => value === null) ||
    !emailPattern.test(email)
  )
    return res
      .status(400)
      .json({ message: "E-posta, konu ve açıklamayı kontrol edin." });
  req.applicationRequest = {
    appId: APP_ID,
    type: body.type,
    email,
    subject,
    message,
    appVersion,
  };
  next();
}
function validateList(req, res, next) {
  const optional = (value, values) =>
    value === undefined ||
    value === "" ||
    (typeof value === "string" && values.includes(value));
  const integer = (value, fallback, max) => {
    if (value === undefined) return fallback;
    if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) return null;
    const number = Number(value);
    return Number.isSafeInteger(number) && number <= max ? number : null;
  };
  const page = integer(req.query.page, 1, 100000);
  const limit = integer(req.query.limit, 20, 50);
  if (
    !optional(req.query.appId, APP_IDS) ||
    !optional(req.query.type, TYPES) ||
    !optional(req.query.status, STATUSES) ||
    page === null ||
    limit === null
  )
    return res
      .status(400)
      .json({ message: "Talep filtrelerini veya sayfalamayı kontrol edin." });
  req.applicationQuery = {
    appId: req.query.appId || APP_ID,
    page,
    limit,
    type: req.query.type || "",
    status: req.query.status || "",
  };
  next();
}
function validateStatus(req, res, next) {
  if (!STATUSES.includes(req.body?.status))
    return res.status(400).json({ message: "Geçersiz talep durumu." });
  const internalNote =
    req.body.internalNote === undefined
      ? undefined
      : text(req.body.internalNote, 10000);
  if (internalNote === null)
    return res
      .status(400)
      .json({ message: "İç not en fazla 10.000 karakter olabilir." });
  req.applicationUpdate = {
    status: req.body.status,
    ...(internalNote === undefined ? {} : { internalNote }),
  };
  next();
}
module.exports = {
  APP_ID,
  APP_IDS,
  PAGE_SLUGS,
  TYPES,
  STATUSES,
  parseDocument,
  validateDocument,
  validateRequest,
  validateList,
  validateStatus,
};
