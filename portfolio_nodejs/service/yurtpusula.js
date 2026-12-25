const db = require("../config/firebase");
const {
  APP_IDS,
  parseDocument,
  STATUSES,
  TYPES,
} = require("../middleware/yurtpusulaValidation");

function createService(APP_ID) {
const handlers = {};
const pageRef = () => db.collection("appPages").doc(APP_ID);
const requestCollection = () => db.collection("appRequests");
const LIST_CAP = 500;
const transitions = {
  new: ["in-progress", "waiting-for-user", "resolved", "closed"],
  "in-progress": ["waiting-for-user", "resolved", "closed"],
  "waiting-for-user": ["in-progress", "resolved", "closed"],
  resolved: ["in-progress", "closed"],
  closed: ["in-progress"],
};
function toIso(value) {
  const date =
    value && typeof value.toDate === "function"
      ? value.toDate()
      : value instanceof Date
        ? value
        : typeof value === "string"
          ? new Date(value)
          : null;
  return date && Number.isFinite(date.getTime()) ? date.toISOString() : null;
}
const safeText = (value) => (typeof value === "string" ? value : "");
const unavailable = (res) =>
  res
    .status(503)
    .json({
      message:
        "Uygulama hizmetine şu anda ulaşılamıyor. Lütfen yeniden deneyin.",
    });
const noStore = (res) => res.set("Cache-Control", "no-store");
const actorId = (req) => safeText(req.user?.id || req.user?._id);
function snapshotDocument(value, published) {
  return parseDocument(value, published);
}
function documentResponse(root) {
  return {
    draft: snapshotDocument(root?.draft, false),
    published: snapshotDocument(root?.published, true),
  };
}
function requestResponse(snapshot) {
  const value = snapshot.data();
  const expiresAt = toIso(value.expiresAt);
  return {
    id: snapshot.id,
    appId: value.appId,
    type: TYPES.includes(value.type) ? value.type : "support",
    email: safeText(value.email),
    subject: safeText(value.subject),
    message: safeText(value.message),
    appVersion: safeText(value.appVersion),
    status: STATUSES.includes(value.status) ? value.status : "new",
    internalNote: safeText(value.internalNote),
    policyVersion: safeText(value.policyVersion),
    retentionDays: Number.isInteger(value.retentionDays)
      ? value.retentionDays
      : null,
    createdAt: toIso(value.createdAt),
    updatedAt: toIso(value.updatedAt),
    expiresAt,
    retentionDue: expiresAt !== null && Date.parse(expiresAt) <= Date.now(),
  };
}

handlers.publicDocument = async (req, res) => {
  try {
    const snapshot = await pageRef().get();
    const published = snapshot.exists
      ? snapshotDocument(snapshot.data().published, true)
      : null;
    if (!published) {
      noStore(res);
      return res
        .status(404)
        .json({ message: "Uygulama sayfaları henüz yayımlanmadı." });
    }
    res.set("Cache-Control", "public, max-age=60");
    return res.json(published);
  } catch {
    noStore(res);
    return unavailable(res);
  }
};
handlers.adminDocument = async (req, res) => {
  noStore(res);
  try {
    const snapshot = await pageRef().get();
    return res.json(documentResponse(snapshot.exists ? snapshot.data() : null));
  } catch {
    return unavailable(res);
  }
};
handlers.saveDocument = async (req, res) => {
  noStore(res);
  const { action, document } = req.applicationPage;
  try {
    const ref = pageRef();
    const now = new Date();
    const result = await db.runTransaction(async (transaction) => {
      const previous = await transaction.get(ref);
      const existing = previous.exists ? previous.data() : {};
      const values = {
        draft: document,
        draftUpdatedAt: now,
        draftUpdatedBy: actorId(req),
      };
      if (action === "publish")
        Object.assign(values, {
          published: document,
          publishedAt: now,
          publishedBy: actorId(req),
          publishConfirmations: {
            dataPractices: true,
            audienceReviewed: true,
            retentionReviewed: true,
          },
        });
      // Saving a draft never replaces or removes the published snapshot.
      transaction.set(ref, values, { merge: true });
      return {
        draft: document,
        published:
          action === "publish"
            ? document
            : snapshotDocument(existing.published, true),
      };
    });
    return res.json(result);
  } catch {
    return unavailable(res);
  }
};
handlers.createRequest = async (req, res) => {
  noStore(res);
  const input = req.applicationRequest;
  if (input.honeypot) return res.status(201).json({ received: true });
  try {
    const ref = requestCollection().doc();
    const now = new Date();
    const accepted = await db.runTransaction(async (transaction) => {
      const snapshot = await transaction.get(pageRef());
      const published = snapshot.exists
        ? snapshotDocument(snapshot.data().published, true)
        : null;
      if (!published) return false;
      const expiresAt = new Date(
        now.getTime() + published.requestRetentionDays * 24 * 60 * 60 * 1000,
      );
      transaction.create(ref, {
        appId: APP_ID,
        type: input.type,
        email: input.email,
        subject: input.subject,
        message: input.message,
        appVersion: input.appVersion,
        status: "new",
        internalNote: "",
        createdAt: now,
        updatedAt: now,
        policyVersion: published.policyVersion,
        retentionDays: published.requestRetentionDays,
        expiresAt,
      });
      return true;
    });
    if (!accepted)
      return res
        .status(409)
        .json({
          message:
            "Destek bilgileri henüz yayımlanmadığı için talep alınamıyor.",
        });
    // No account lookup, private fields, or document ID is exposed publicly.
    return res.status(201).json({ received: true });
  } catch {
    return unavailable(res);
  }
};
handlers.listRequests = async (req, res) => {
  noStore(res);
  try {
    const { page, limit, type, status } = req.applicationQuery;
    // Bounded single-field query avoids composite index setup for this small
    // application. Above this cap, migrate to indexed cursor pagination.
    const snapshot = await requestCollection()
      .where("appId", "==", APP_ID)
      .limit(LIST_CAP + 1)
      .get();
    if (snapshot.size > LIST_CAP)
      return res
        .status(503)
        .json({
          message:
            "Talep hacmi yönetim sınırını aştı. Saklama süresini aşan kayıtları temizleyin veya indeksli sayfalamaya geçin.",
        });
    const entries = snapshot.docs
      .map(requestResponse)
      .filter(
        (value) =>
          (!type || value.type === type) &&
          (!status || value.status === status),
      )
      .sort(
        (left, right) =>
          (Date.parse(right.createdAt || "") || 0) -
            (Date.parse(left.createdAt || "") || 0) ||
          left.id.localeCompare(right.id),
      );
    const total = entries.length;
    return res.json({
      requests: entries.slice((page - 1) * limit, page * limit),
      total,
      pages: Math.max(1, Math.ceil(total / limit)),
      currentPage: page,
    });
  } catch {
    return unavailable(res);
  }
};
handlers.updateRequest = async (req, res) => {
  noStore(res);
  try {
    const ref = requestCollection().doc(req.params.id);
    const update = req.applicationUpdate;
    const now = new Date();
    const result = await db.runTransaction(async (transaction) => {
      const snapshot = await transaction.get(ref);
      if (!snapshot.exists || !APP_IDS.includes(snapshot.data().appId))
        return { code: "not-found" };
      const previous = snapshot.data();
      if (!STATUSES.includes(previous.status))
        return { code: "invalid-transition" };
      if (
        update.status !== previous.status &&
        !transitions[previous.status].includes(update.status)
      )
        return { code: "invalid-transition" };
      transaction.update(ref, {
        ...update,
        updatedAt: now,
        updatedBy: actorId(req),
      });
      return {
        code: "ok",
        data: requestResponse({
          id: snapshot.id,
          data: () => ({ ...previous, ...update, updatedAt: now }),
        }),
      };
    });
    if (result.code === "not-found")
      return res.status(404).json({ message: "Talep bulunamadı." });
    if (result.code === "invalid-transition")
      return res
        .status(409)
        .json({
          message:
            "Bu durum geçişine izin verilmiyor. Güncel talebi yeniden yükleyin.",
        });
    return res.json(result.data);
  } catch {
    return unavailable(res);
  }
};
handlers.deleteRequest = async (req, res) => {
  noStore(res);
  try {
    const ref = requestCollection().doc(req.params.id);
    const deleted = await db.runTransaction(async (transaction) => {
      const snapshot = await transaction.get(ref);
      if (!snapshot.exists || !APP_IDS.includes(snapshot.data().appId)) return false;
      transaction.delete(ref);
      return true;
    });
    if (!deleted) return res.status(404).json({ message: "Talep bulunamadı." });
    return res.json({ deleted: true });
  } catch {
    return unavailable(res);
  }
};

return handlers;
}
module.exports = { ...createService("yurtpusula"), forApplication: createService };
