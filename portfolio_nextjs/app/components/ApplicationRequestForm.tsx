"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle, FiSend } from "react-icons/fi";
import { API_BASE_URL } from "../api/config";
import { localizedPath } from "../i18n/config";

export default function ApplicationRequestForm({ type, email, retentionDays, en, appId = "yurtpusula", appName = "YurtPusula" }: { appId?: string; appName?: string; type: "support" | "deletion"; email: string; retentionDays: number; en: boolean }) {
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const text = (key: string) => String(values.get(key) || "").trim();
    lock.current = true; setBusy(true); setError("");
    try {
      const response = await fetch(`${API_BASE_URL}/user/app-requests`, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ appId, type, email: text("email"), subject: text("subject"), message: text("message"), appVersion: text("appVersion"), website: text("website") }), cache: "no-store", signal: AbortSignal.timeout(15000) });
      if (response.status === 429) { setError(en ? "Too many requests. Please wait a minute or contact us by email." : "Çok fazla talep gönderildi. Bir dakika bekleyin veya e-posta ile ulaşın."); return; }
      if (!response.ok || (await response.json()).received !== true) throw new Error("REQUEST_FAILED");
      setSent(true); form.reset();
    } catch { setError(en ? "Your request could not be confirmed. Please retry or contact us by email. If the connection dropped after sending, the request may have been received." : "Talebinizin alındığı doğrulanamadı. Yeniden deneyebilir veya e-posta ile ulaşabilirsiniz. Bağlantı gönderimden sonra kesildiyse talep alınmış olabilir."); }
    finally { lock.current = false; setBusy(false); }
  }
  return <section id="request" className="surface-card application-request" aria-labelledby="application-request-title">
    <div className="application-request__intro"><span className="application-eyebrow">{en ? "Contact the developer" : "Geliştiriciye ulaş"}</span><h2 id="application-request-title">{type === "deletion" ? (en ? "Ask for deletion assistance" : "Silme yardımı / veri talebi") : (en ? "Send a support request" : "Destek talebi gönder")}</h2><p className="text-quiet">{en ? "Only the information needed to help you." : "Yardımcı olabilmemiz için gereken bilgiler yeterli."}</p></div>
    {sent ? <div className="application-notice" role="status"><FiCheckCircle aria-hidden="true" /><div><h3 className="font-bold">{en ? "Your request was received." : "Talebiniz alındı."}</h3><p>{en ? "It is available to the developer for review. This does not confirm account deletion or send an automatic email." : "Talep geliştiricinin incelemesine iletildi. Bu mesaj hesabınızın silindiği veya otomatik e-posta gönderildiği anlamına gelmez."}</p><button type="button" className="button-secondary mt-4" onClick={() => setSent(false)}>{en ? "Send another request" : "Yeni talep oluştur"}</button></div></div> : <form onSubmit={submit} className="grid gap-5" aria-busy={busy}>
      <fieldset disabled={busy} className="grid min-w-0 gap-5"><legend className="sr-only">{en ? "Request details" : "Talep bilgileri"}</legend>
        <div className="grid gap-5 sm:grid-cols-2"><div><label className="mb-2 block font-semibold" htmlFor="application-email">{en ? "Your email" : "E-posta adresiniz"}</label><input className="form-field" id="application-email" name="email" type="email" autoComplete="email" maxLength={254} required /></div><div><label className="mb-2 block font-semibold" htmlFor="application-version">{en ? "App version (optional)" : "Uygulama sürümü (isteğe bağlı)"}</label><input className="form-field" id="application-version" name="appVersion" maxLength={50} placeholder="1.2.0" /></div></div>
        <div><label className="mb-2 block font-semibold" htmlFor="application-subject">{en ? "Subject" : "Konu"}</label><input className="form-field" id="application-subject" name="subject" maxLength={200} required /></div>
        <div><label className="mb-2 block font-semibold" htmlFor="application-message">{en ? "How can we help?" : "Nasıl yardımcı olabiliriz?"}</label><textarea className="form-field" id="application-message" name="message" rows={6} maxLength={10000} aria-describedby="application-data-warning" required /><p id="application-data-warning" className="mt-2 text-sm text-quiet">{en ? "Do not include passwords, verification codes or identity documents." : "Şifre, doğrulama kodu veya kimlik belgesi bilgisi yazmayın."}</p></div>
        <div className="application-honeypot" aria-hidden="true"><label htmlFor="application-website">Website</label><input id="application-website" name="website" autoComplete="off" tabIndex={-1} /></div>
        {type === "deletion" && <label className="flex items-start gap-3 text-sm"><input className="mt-1" type="checkbox" required /><span>{en ? "I understand this form cannot remotely delete local game data. I am requesting assistance or deletion of information sent to the developer." : "Bu formun cihazdaki oyun verilerini uzaktan silemeyeceğini; yardım veya geliştiriciye ilettiğim bilgilerin silinmesini talep ettiğimi anlıyorum."}</span></label>}
        <p className="text-sm text-quiet">{en ? `Request records are scheduled for cleanup after ${retentionDays} days from submission. ` : `Talep kayıtları gönderimden ${retentionDays} gün sonra temizlenmek üzere kaydedilir. `}<Link className="text-brand underline" href={localizedPath(`/${appId}/privacy-policy`, en ? "en" : "tr")}>{en ? "Read the privacy policy" : "Gizlilik politikasını oku"}</Link></p>
        <button type="submit" className="button-primary justify-self-start"><FiSend aria-hidden="true" />{busy ? (en ? "Sending…" : "Gönderiliyor…") : (en ? "Send request" : "Talebi gönder")}</button>
      </fieldset>{error && <p className="text-danger" role="alert">{error}</p>}
    </form>}
    <a className="application-email" href={`mailto:${email}?subject=${encodeURIComponent(type === "deletion" ? `${appName} — Hesap/veri silme yardımı` : `${appName} — Destek`)}`}>{en ? "Prefer email?" : "E-posta ile ulaşmak ister misin?"} <span>{email}</span><FiArrowUpRight aria-hidden="true" /></a>
  </section>;
}
