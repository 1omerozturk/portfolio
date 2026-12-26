export const appPageKeys = [
  "privacy-policy",
  "delete-account",
  "support",
  "terms-of-service",
] as const;
export type AppPageKey = (typeof appPageKeys)[number];
export type AppPageContent = {
  title: string;
  titleEn: string;
  content: string;
  contentEn: string;
};
export type PageDocument = {
  developerName: string;
  supportEmail: string;
  testLink:string;
  policyVersion: string;
  effectiveDate: string;
  requestRetentionDays: number;
  pages: Record<AppPageKey, AppPageContent>;
};
export type AppRequestStatus =
  | "new"
  | "in-progress"
  | "waiting-for-user"
  | "resolved"
  | "closed";
export type AppRequest = {
  id: string;
  appId: string;
  type: "support" | "deletion";
  email: string;
  subject: string;
  message: string;
  appVersion: string;
  status: AppRequestStatus;
  internalNote: string;
  createdAt: string;
  updatedAt: string;
  policyVersion: string;
  retentionUntil: string;
  retentionDue: boolean;
};
export type PageBundle = {
  draft: PageDocument | null;
  published: PageDocument | null;
};
export type PublishConfirmations = {
  dataPractices: boolean;
  audienceReviewed: boolean;
  retentionReviewed: boolean;
};

export function parsePageDocument(value: unknown): PageDocument | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const data = value as Record<string, unknown>;
  if (
    !["developerName", "supportEmail", "policyVersion", "testLink", "effectiveDate"].every(
      (key) => typeof data[key] === "string",
    )
  )
    return null;
  if (
    typeof data.requestRetentionDays !== "number" ||
    !Number.isInteger(data.requestRetentionDays) ||
    data.requestRetentionDays < 1 ||
    data.requestRetentionDays > 3650 ||
    !data.pages ||
    typeof data.pages !== "object"
  )
    return null;
  const pages = { ...(data.pages as Record<string, Record<string, unknown>>) };
  // Older published bundles remain valid until terms are explicitly published.
  if (pages["terms-of-service"] === undefined) pages["terms-of-service"] = { title: "", titleEn: "", content: "", contentEn: "" };
  if (
    !appPageKeys.every(
      (key) =>
        pages[key] &&
        ["title", "titleEn", "content", "contentEn"].every(
          (field) => typeof pages[key][field] === "string",
        ),
    )
  )
    return null;
  return {
    developerName: data.developerName as string,
    supportEmail: data.supportEmail as string,
    testLink: data.testLink as string,
    policyVersion: data.policyVersion as string,
    effectiveDate: data.effectiveDate as string,
    requestRetentionDays: data.requestRetentionDays,
    pages: Object.fromEntries(
      appPageKeys.map((key) => [
        key,
        {
          title: pages[key].title,
          titleEn: pages[key].titleEn,
          content: pages[key].content,
          contentEn: pages[key].contentEn,
        },
      ]),
    ) as PageDocument["pages"],
  };
}

export function resolvePageText(content: string, document: PageDocument) {
  return content
    .replaceAll("{{developerName}}", document.developerName)
    .replaceAll("{{supportEmail}}", document.supportEmail)
    .replaceAll(
      "{{requestRetentionDays}}",
      String(document.requestRetentionDays),
    );
}
