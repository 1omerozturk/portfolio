import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiCompass, FiMail } from "react-icons/fi";
import { getLocale } from "../../i18n/server";
import { localizedPath } from "../../i18n/config";
import { createLocalizedPageMetadata } from "../../i18n/metadata";
import { appPageKeys, resolvePageText, type AppPageKey } from "../../applications/types";
import { getYurtPusulaPages } from "../../applications/publicPages";
import { yurtPusulaDraft } from "../../applications/yurtpusulaContent";
import ArticleBody from "../../components/ArticleBody";
import ApplicationRequestForm from "../../components/ApplicationRequestForm";

type Props = { params: Promise<{ page: string }> };
const labels = { "privacy-policy": ["Gizlilik politikası", "Privacy policy"], "delete-account": ["Hesap ve veri silme", "Account & data deletion"], support: ["Destek", "Support"], "terms-of-service": ["Hizmet şartları", "Terms of service"] };
function key(value: string): AppPageKey { if (!(appPageKeys as readonly string[]).includes(value)) notFound(); return value as AppPageKey; }
export async function generateMetadata({ params }: Props) {
  const slug = key((await params).page); const en = (await getLocale()) === "en"; const result = await getYurtPusulaPages();
  const publishedPage = result.status === "ok" ? result.data.pages[slug] : null;
  const source = publishedPage?.content.trim() ? publishedPage : yurtPusulaDraft.pages[slug];
  const title = source ? (en && source.titleEn ? source.titleEn : source.title) : `YurtPusula ${labels[slug][en ? 1 : 0]}`;
  const metadata = await createLocalizedPageMetadata(title, en ? "YurtPusula privacy and support information from the developer." : "YurtPusula geliştiricisinden gizlilik ve destek bilgileri.", `/yurtpusula/${slug}`);
  return { ...metadata, ...(result.status !== "ok" || !publishedPage?.content.trim() ? { robots: { index: false, follow: false } } : {}) };
}
export default async function ApplicationPage({ params }: Props) {
  const slug = key((await params).page); const locale = await getLocale(); const en = locale === "en"; const result = await getYurtPusulaPages();
  const preview = result.status !== "ok" || !result.data.pages[slug].content.trim();
  const document = result.status === "ok" ? result.data : yurtPusulaDraft; const page = preview ? yurtPusulaDraft.pages[slug] : document.pages[slug]; const englishAvailable = Boolean(page.contentEn.trim() && page.titleEn.trim());
  const title = en && englishAvailable ? page.titleEn : page.title;
  const content = resolvePageText(en && englishAvailable ? page.contentEn : page.content, document);
  const date = new Date(`${document.effectiveDate}T00:00:00Z`);
  return <main className="surface-page application-page"><div className="application-container">
    <Link href={localizedPath("/yurtpusula", locale)} className="application-back"><FiArrowLeft aria-hidden="true" />{en ? "YurtPusula help" : "YurtPusula yardım merkezi"}</Link>
    <header className="application-hero application-hero--document"><span className="application-brand"><FiCompass aria-hidden="true" /> YurtPusula</span><h1>{title}</h1><p>{document.developerName} <span aria-hidden="true">·</span> {en ? "Version" : "Sürüm"} {document.policyVersion}{!preview && document.effectiveDate && <> <span aria-hidden="true">·</span> <time dateTime={document.effectiveDate}>{Number.isNaN(date.getTime()) ? document.effectiveDate : date.toLocaleDateString(en ? "en-GB" : "tr-TR", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" })}</time></>}</p></header>
    <nav className="application-nav" aria-label={en ? "YurtPusula pages" : "YurtPusula sayfaları"}>{appPageKeys.map(path => <Link key={path} href={localizedPath(`/yurtpusula/${path}`, locale)} aria-current={path === slug ? "page" : undefined}>{labels[path][en ? 1 : 0]}</Link>)}</nav>
    {preview && <p className="application-notice mb-5" role="note">{en ? "Draft preview. The published version is not currently available. Contact the developer by email for assistance." : "Taslak önizlemesi. Yayımlanmış sürüm şu anda mevcut değil veya yüklenemiyor. Yardım için geliştiriciye e-posta gönderebilirsiniz."}</p>}
    {en && !englishAvailable && <p className="application-notice mb-5" role="note">An English version is not available yet. The Turkish text is shown below.</p>}
    <article lang={en && !englishAvailable ? "tr" : locale} className="surface-card application-document" aria-label={title}><ArticleBody content={content} /></article>
    {!preview && (slug === "support" || slug === "delete-account") && <ApplicationRequestForm key={slug} type={slug === "support" ? "support" : "deletion"} email={document.supportEmail} retentionDays={document.requestRetentionDays} en={en} />}
    <div className="application-contact"><FiMail aria-hidden="true" /><div><p>{en ? "Questions about your data?" : "Verilerinle ilgili sorun mu var?"}</p><a href={`mailto:${document.supportEmail}`} className="text-brand underline">{document.supportEmail}</a></div></div>
  </div></main>;
}
