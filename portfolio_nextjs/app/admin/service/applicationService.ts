import { API_BASE_URL, PUBLIC_API_TIMEOUT_MS } from "../../api/config";
import { getAdminConfig } from "../../api/api";
import { normalizeApiDate } from "../../api/payload";
import {
  parsePageDocument,
  type AppRequest,
  type AppRequestStatus,
  type PageBundle,
  type PageDocument,
  type PublishConfirmations,
} from "../../applications/types";

async function request(path: string, method = "GET", payload?: unknown) {
  const response = await fetch(`${API_BASE_URL}/admin${path}`, {
    method,
    headers: {
      ...getAdminConfig()?.headers,
      Accept: "application/json",
      ...(payload ? { "Content-Type": "application/json" } : {}),
    },
    ...(payload ? { body: JSON.stringify(payload) } : {}),
    cache: "no-store",
    signal: AbortSignal.timeout(PUBLIC_API_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`API_${response.status}`);
  return response.status === 204 ? null : response.json();
}
function bundle(value: unknown): PageBundle {
  if (
    !value ||
    typeof value !== "object" ||
    !("draft" in value) ||
    !("published" in value)
  )
    throw new Error("INVALID_BUNDLE");
  const draft = parsePageDocument(value.draft),
    published = parsePageDocument(value.published);
  if (
    (value.draft !== null && !draft) ||
    (value.published !== null && !published)
  )
    throw new Error("INVALID_BUNDLE");
  return { draft, published };
}
function appRequest(value: Record<string, unknown>): AppRequest {
  if (
    typeof value.id !== "string" ||
    !["support", "deletion"].includes(String(value.type)) ||
    !["new", "in-progress", "waiting-for-user", "resolved", "closed"].includes(
      String(value.status),
    )
  )
    throw new Error("INVALID_REQUEST");
  const text = (key: string) =>
    typeof value[key] === "string" ? (value[key] as string) : "";
  return {
    id: value.id,
    appId: text("appId"),
    type: value.type as AppRequest["type"],
    email: text("email"),
    subject: text("subject"),
    message: text("message"),
    appVersion: text("appVersion"),
    status: value.status as AppRequestStatus,
    internalNote: text("internalNote"),
    createdAt: normalizeApiDate(value.createdAt) || "",
    updatedAt: normalizeApiDate(value.updatedAt) || "",
    policyVersion: text("policyVersion"),
    retentionUntil: normalizeApiDate(value.expiresAt) || "",
    retentionDue: value.retentionDue === true,
  };
}
export const ApplicationAdminService = {
  async getPages(appId = "yurtpusula") {
    return bundle(await request(`/app-pages/${encodeURIComponent(appId)}`));
  },
  async savePages(
    document: PageDocument,
    action: "save-draft" | "publish",
    confirmations?: PublishConfirmations,
    appId = "yurtpusula",
  ) {
    const result = bundle(
      await request(`/app-pages/${encodeURIComponent(appId)}`, "PUT", {
        ...document,
        action,
        ...(confirmations ? { confirmations } : {}),
      }),
    );
    const saved = action === "publish" ? result.published : result.draft;
    const expected = document.pages["terms-of-service"];
    const actual = saved?.pages["terms-of-service"];
    if (!actual || (["title", "titleEn", "content", "contentEn"] as const).some(field => actual[field] !== expected[field].trim())) {
      throw new Error("APP_PAGES_SCHEMA_OUTDATED");
    }
    return result;
  },
  async getRequests(
    query: string,
  ): Promise<{
    requests: AppRequest[];
    total: number;
    pages: number;
    currentPage: number;
  }> {
    const result = await request(`/app-requests?${query}`);
    if (
      !result ||
      !Array.isArray(result.requests) ||
      ![result.total, result.pages, result.currentPage].every(
        (value) => Number.isSafeInteger(value) && value >= 0,
      )
    )
      throw new Error("INVALID_LIST");
    return {
      requests: result.requests.map(appRequest),
      total: result.total,
      pages: result.pages,
      currentPage: result.currentPage,
    };
  },
  async updateRequest(
    id: string,
    payload: { status: AppRequestStatus; internalNote?: string },
  ) {
    return appRequest(
      await request(
        `/app-requests/${encodeURIComponent(id)}`,
        "PATCH",
        payload,
      ),
    );
  },
  async deleteRequest(id: string): Promise<void> {
    await request(`/app-requests/${encodeURIComponent(id)}`, "DELETE");
  },
};
