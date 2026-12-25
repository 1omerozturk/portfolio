import "server-only";
import { cache } from "react";
import { API_BASE_URL, PUBLIC_API_TIMEOUT_MS } from "../api/config";
import { parsePageDocument, type PageDocument } from "./types";

type Result =
  | { status: "ok"; data: PageDocument }
  | { status: "unpublished" | "unavailable" };
export const getApplicationPages = cache(async (appId: string): Promise<Result> => {
  try {
    const response = await fetch(`${API_BASE_URL}/user/app-pages/${encodeURIComponent(appId)}`, {
      next: { revalidate: 60 },
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(Math.min(8000, PUBLIC_API_TIMEOUT_MS)),
    });
    if (response.status === 404) return { status: "unpublished" };
    if (!response.ok) return { status: "unavailable" };
    const data = parsePageDocument(await response.json());
    if (
      !data ||
      !data.developerName ||
      !data.supportEmail ||
      !data.effectiveDate
    )
      return { status: "unavailable" };
    return { status: "ok", data };
  } catch {
    return { status: "unavailable" };
  }
});

export const getYurtPusulaPages = () => getApplicationPages("yurtpusula");
