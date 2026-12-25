import "server-only";
import Link from "next/link";
import { cache } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { applications, type ApplicationId } from "./registry";
import { localizedPath, type Locale } from "../i18n/config";
import { API_BASE_URL } from "../api/config";
const projectId = cache(async (applicationId: ApplicationId) => {
  const app = applications[applicationId];
  if (app.projectId) return app.projectId;
  try {
    const response = await fetch(`${API_BASE_URL}/user/projects`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) });
    if (!response.ok) return null;
    const payload = await response.json();
    const records = Array.isArray(payload) ? payload : Array.isArray(payload.data) ? payload.data : [];
    const normalize = (value: string) => value.toLocaleLowerCase("tr-TR").replace(/\s/g, "");
    const record = records.find((item: { title?: unknown; isShowcasing?: unknown }) => typeof item.title === "string" && item.isShowcasing !== false && normalize(item.title) === normalize(app.projectTitle));
    const id = record?.id || record?._id;
    return typeof id === "string" && id.trim() && !id.includes("/") ? id : null;
  } catch { return null; }
});
export default async function GameProjectLink({ applicationId, locale }: { applicationId: ApplicationId; locale: Locale }) {
  const app = applications[applicationId]; const id = await projectId(applicationId); const en = locale === "en";
  return <section className="surface-card mb-6 flex flex-wrap items-center justify-between gap-4 p-5" aria-label={en ? "Game project" : "Oyun projesi"}><div><h2 className="font-bold">{app.name}</h2><p className="mt-1 text-sm text-quiet">{en ? "Screenshots, development notes and technical details." : "Ekran görüntüleri, geliştirme notları ve teknik detaylar."}</p></div>{id ? <Link className="button-secondary" href={localizedPath(`/projects/${encodeURIComponent(id)}`, locale)}>{en ? "View project" : "Projeyi incele"}<FiArrowUpRight aria-hidden="true" /></Link> : <p className="text-sm text-quiet">{en ? "Project details will be available after the project is added." : "Proje kaydı eklendiğinde detay bağlantısı burada görünecek."}</p>}</section>;
}
