"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import AdminPageHeading from "./AdminPageHeading";
import BlogEditor from "./BlogEditor";
import { ApplicationAdminService } from "../service/applicationService";
import { applications, type ApplicationId } from "../../applications/registry";
import type { AppPageContent, AppPageKey, PageDocument } from "../../applications/types";

const pageOptions: { key: AppPageKey; label: string }[] = [
  { key: "privacy-policy", label: "Gizlilik politikası" },
  { key: "delete-account", label: "Hesap silme yardımı" },
  { key: "support", label: "Destek" },
  { key: "terms-of-service", label: "Hizmet şartları" },
];
const emptyConfirmations = { dataPractices: false, audienceReviewed: false, retentionReviewed: false };
type Confirmations = typeof emptyConfirmations;
type Action = "save-draft" | "publish";

function cloneDocument(value: PageDocument, defaultDocument: PageDocument): PageDocument {
  const terms = value.pages["terms-of-service"];
  const pages = { ...value.pages, "terms-of-service": terms && (terms.title || terms.content || terms.titleEn || terms.contentEn) ? terms : defaultDocument.pages["terms-of-service"] };
  return { ...value, pages: Object.fromEntries(Object.entries(pages).map(([key, page]) => [key, { ...page }])) as PageDocument["pages"] };
}

export default function ApplicationPagesAdmin({ appId }: { appId: ApplicationId }) {
  const application = applications[appId]; const defaultDocument = application.draft;
  const [document, setDocument] = useState<PageDocument | null>(null);
  const [published, setPublished] = useState<PageDocument | null>(null);
  const [selectedPage, setSelectedPage] = useState<AppPageKey>("privacy-policy");
  const [language, setLanguage] = useState<"tr" | "en">("tr");
  const [confirmations, setConfirmations] = useState<Confirmations>({ ...emptyConfirmations });
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState<Action | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const readyToPublish = Object.values(confirmations).every(Boolean);

  useEffect(() => {
    let active = true;
    ApplicationAdminService.getPages(appId).then(result => {
      if (!active) return;
      setDocument(cloneDocument(result.draft ?? result.published ?? defaultDocument, defaultDocument));
      setPublished(result.published);
      setFailed(false);
    }).catch(() => { if (active) setFailed(true); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [attempt, appId, defaultDocument]);

  function changeDocument(next: (previous: PageDocument) => PageDocument) {
    setDocument(previous => previous ? next(previous) : previous);
    setConfirmations({ ...emptyConfirmations });
    setNotice("");
    setError("");
  }

  function changePage(field: keyof AppPageContent, value: string) {
    changeDocument(previous => ({ ...previous, pages: { ...previous.pages, [selectedPage]: { ...previous.pages[selectedPage], [field]: value } } }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!document || saving) return;
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const action: Action = submitter?.value === "publish" ? "publish" : "save-draft";
    if (action === "publish" && !readyToPublish) { setError("Yayımlamadan önce veri işleme, hedef kitle ve saklama bilgilerini doğrulayın."); return; }
    if (action === "publish" && pageOptions.some(({ key }) => !document.pages[key].title.trim() || !document.pages[key].content.trim())) {
      setError("Yayımlamak için dört sayfanın Türkçe başlığı ve içeriği tamamlanmalıdır.");
      return;
    }
    if (new TextEncoder().encode(JSON.stringify({ ...document, action, confirmations })).length > 180000) {
      setError("Sayfa içeriklerinin toplam boyutu çok büyük. Metinleri kısaltıp yeniden deneyin."); return;
    }
    setSaving(action); setError(""); setNotice("");
    try {
      const result = await ApplicationAdminService.savePages(document, action, action === "publish" ? confirmations : undefined, appId);
      setDocument(cloneDocument(result.draft ?? result.published ?? document, defaultDocument));
      setPublished(result.published);
      setConfirmations({ ...emptyConfirmations });
      setNotice(action === "publish" ? "Uygulama sayfaları yayımlandı. Herkese açık bağlantıları kontrol edebilirsiniz." : "Taslak kaydedildi. Mevcut yayımlanmış sayfalar değiştirilmedi.");
    } catch (error) { setError(error instanceof Error && error.message === "APP_PAGES_SCHEMA_OUTDATED" ? "API, hizmet şartları metnini eksiksiz kaydettiğini doğrulayamadı. Backend sürümünü güncelleyip metni kontrol edin; işlem başarılı kabul edilmedi." : "Sayfalar kaydedilemedi. Bilgileri ve API bağlantısını kontrol edip yeniden deneyin."); }
    finally { setSaving(null); }
  }

  return <section className="mx-auto max-w-5xl">
    <AdminPageHeading className="mb-3 text-3xl font-bold">{application.name} sayfaları</AdminPageHeading>
    {appId === "son-vagon" && <p className="surface-card mb-5 p-5 text-sm text-quiet">Proje detay kaydı henüz yoksa <Link href="/admin/dashboard/projects/add" className="text-brand underline">Proje ekle</Link> ekranındaki Son Vagon taslağını kullanabilirsiniz. Kaydı yayımladığınızda yardım sayfalarındaki proje bağlantısı otomatik oluşur.</p>}
    <p className="mb-6 max-w-3xl text-quiet">Gizlilik, hizmet şartları, hesap silme yardımı ve destek metinlerini birlikte yönetin. Taslak kaydı yayımlanmış metni değiştirmez; yayımla işlemi dört sayfayı aynı sürümle günceller.</p>
    <nav aria-label="Uygulama yönetim bağlantıları" className="mb-6 flex flex-wrap gap-3"><Link href="/admin/dashboard/app-requests" className="button-secondary">Uygulama talepleri</Link>{pageOptions.map(page => <a key={page.key} href={`/${appId}/${page.key}`} target="_blank" rel="noopener noreferrer" className="button-secondary">{page.label} ↗<span className="sr-only"> (yeni sekmede açılır)</span></a>)}</nav>
    {loading ? <p role="status" className="surface-card p-6">Sayfa bilgileri yükleniyor…</p> : failed ? <div className="surface-card p-6" role="alert"><p>Sayfa bilgileri yüklenemedi. Mevcut kaydın üzerine yazmamak için editör açılmadı.</p><button type="button" className="button-secondary mt-4" onClick={() => { setLoading(true); setAttempt(value => value + 1); }}>Yeniden dene</button></div> : document && <>
      <div className="surface-card mb-6 grid gap-3 p-5 sm:grid-cols-2" aria-label="Yayın durumu">
        <div><p className="text-sm text-quiet">Yayımlanmış sürüm</p><p className="mt-1 font-semibold">{published ? `${published.policyVersion} · ${published.effectiveDate}` : "Henüz yayımlanmadı"}</p></div>
        <div><p className="text-sm text-quiet">Düzenlenen taslak</p><p className="mt-1 font-semibold">{document.policyVersion || "Sürüm belirtilmedi"}</p></div>
        <p className="text-sm text-quiet sm:col-span-2">Oyundaki profiller ve ilerleme cihazda saklanır. Bu panelde bir talebi tamamlandı işaretlemek, telefondaki oyun verilerini uzaktan silmez.</p>
      </div>
      <form onSubmit={submit} className="surface-card grid gap-7 p-5 sm:p-8" aria-busy={Boolean(saving)}>
        <fieldset disabled={Boolean(saving)} className="grid min-w-0 gap-6"><legend className="sr-only">Uygulama sayfalarını düzenle</legend>
          <section aria-labelledby="yurt-identity-heading"><h2 id="yurt-identity-heading" className="mb-4 text-xl font-bold">Geliştirici ve yayın bilgileri</h2><div className="grid gap-4 sm:grid-cols-2">
            <div><label htmlFor="yurt-developer" className="mb-2 block font-semibold">Geliştirici adı</label><input id="yurt-developer" className="form-field" required maxLength={200} value={document.developerName} onChange={event => changeDocument(previous => ({ ...previous, developerName: event.target.value }))} /></div>
            <div><label htmlFor="yurt-support-email" className="mb-2 block font-semibold">Destek e-postası</label><input id="yurt-support-email" type="email" className="form-field" required maxLength={254} value={document.supportEmail} onChange={event => changeDocument(previous => ({ ...previous, supportEmail: event.target.value }))} /></div>
            <div><label htmlFor="yurt-version" className="mb-2 block font-semibold">Politika sürümü</label><input id="yurt-version" className="form-field" required maxLength={50} value={document.policyVersion} onChange={event => changeDocument(previous => ({ ...previous, policyVersion: event.target.value }))} /></div>
            <div><label htmlFor="yurt-effective-date" className="mb-2 block font-semibold">Yürürlük tarihi</label><input id="yurt-effective-date" type="date" className="form-field" required value={document.effectiveDate} onChange={event => changeDocument(previous => ({ ...previous, effectiveDate: event.target.value }))} /></div>
            <div className="sm:col-span-2"><label htmlFor="yurt-retention" className="mb-2 block font-semibold">Web taleplerini saklama süresi (gün)</label><input id="yurt-retention" type="number" className="form-field sm:max-w-xs" min={1} max={3650} step={1} required value={document.requestRetentionDays} onChange={event => changeDocument(previous => ({ ...previous, requestRetentionDays: Number(event.target.value) }))} /><p className="mt-2 text-sm text-quiet">Bu süre web destek/silme talepleri içindir. Oyun profillerinin veya reklam sağlayıcısının saklama süresi değildir. Politika metnindeki açıklamayla aynı olmalıdır.</p></div>
          </div></section>
          <section aria-labelledby="yurt-page-heading" className="grid min-w-0 gap-5 border-t border-line pt-6">
            <h2 id="yurt-page-heading" className="text-xl font-bold">Sayfa içeriği</h2>
            <div className="grid gap-4 sm:grid-cols-2"><div><label htmlFor="yurt-page-select" className="mb-2 block font-semibold">Sayfa</label><select id="yurt-page-select" className="form-field" value={selectedPage} onChange={event => setSelectedPage(event.target.value as AppPageKey)}>{pageOptions.map(page => <option key={page.key} value={page.key}>{page.label}</option>)}</select></div><div><label htmlFor="yurt-language" className="mb-2 block font-semibold">Düzenleme dili</label><select id="yurt-language" className="form-field" value={language} onChange={event => setLanguage(event.target.value as "tr" | "en")}><option value="tr">Türkçe</option><option value="en">English</option></select></div></div>
            <p className="text-sm text-quiet">İngilizce alanlar boşsa mevcut Türkçe içerik kullanılır. Yayımlamadan önce her iki dilin de veri uygulamalarını aynı şekilde anlattığını kontrol edin.</p>
            <p className="text-sm text-quiet">Metindeki <code>{"{{developerName}}"}</code>, <code>{"{{supportEmail}}"}</code> ve <code>{"{{requestRetentionDays}}"}</code> alanları herkese açık sayfada yukarıdaki bilgilerle doldurulur. Editör önizlemesinde bu alanlar ham biçimde görünebilir.</p>
            <div><label htmlFor="yurt-page-title" className="mb-2 block font-semibold">{language === "en" ? "İngilizce sayfa başlığı" : "Türkçe sayfa başlığı"}</label><input id="yurt-page-title" className="form-field" maxLength={200} value={document.pages[selectedPage][language === "en" ? "titleEn" : "title"]} onChange={event => changePage(language === "en" ? "titleEn" : "title", event.target.value)} /></div>
            <BlogEditor key={`${selectedPage}-${language}`} id={`yurt-${selectedPage}-${language}`} label={language === "en" ? "İngilizce içerik" : "Türkçe içerik"} value={document.pages[selectedPage][language === "en" ? "contentEn" : "content"]} onChange={value => changePage(language === "en" ? "contentEn" : "content", value)} />
          </section>
          <section aria-labelledby="yurt-publish-heading" className="grid gap-4 border-t border-line pt-6"><h2 id="yurt-publish-heading" className="text-xl font-bold">Yayımlamadan önce</h2><p className="text-sm text-quiet">Taslak metinleri gerçek uygulama davranışıyla karşılaştırın. Her metin değişikliğinde aşağıdaki kontroller sıfırlanır.</p><p className="text-sm text-quiet">Web taleplerinin otomatik temizlenmesi için Firestore üzerinde <code>expiresAt</code> alanına TTL etkinleştirilmelidir. TTL etkin değilse otomatik temizlik yapılmaz; süresi dolan kayıtlar admin panelinden manuel silinmelidir. Taslaktaki 30 gün varsayılan bir süredir; uygulanacak süreyi siz belirlemelisiniz.</p>
            {([
              ["dataPractices", "Oyunun topladığı verileri, yerel hesap yapısını, reklam SDK'sını ve metinlerdeki servis açıklamalarını doğruladım."],
              ["audienceReviewed", "Hedef yaş grubunu ve gerekiyorsa çocuklara yönelik kullanım/reklam koşullarını gözden geçirdim."],
              ["retentionReviewed", "Destek adresini, web taleplerinin saklama süresini ve silme açıklamalarını doğruladım."],
            ] as const).map(([name, label]) => <label key={name} className="flex items-start gap-3"><input type="checkbox" className="mt-1 shrink-0" checked={confirmations[name]} onChange={event => setConfirmations(previous => ({ ...previous, [name]: event.target.checked }))} /><span>{label}</span></label>)}
          </section>
          <div className="flex flex-wrap gap-3"><button type="submit" name="action" value="save-draft" formNoValidate className="button-secondary">{saving === "save-draft" ? "Taslak kaydediliyor…" : "Taslağı kaydet"}</button><button type="submit" name="action" value="publish" className="button-primary" disabled={!readyToPublish}>{saving === "publish" ? "Yayımlanıyor…" : "Dört sayfayı yayımla"}</button></div>
        </fieldset>
        {error && <p role="alert" className="text-danger">{error}</p>}{notice && <p role="status" className="text-ink">{notice}</p>}
      </form>
    </>}
  </section>;
}
