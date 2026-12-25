"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import AdminPageHeading from "../../components/AdminPageHeading";
import { ApplicationAdminService } from "../../service/applicationService";
import type { AppRequest, AppRequestStatus } from "../../../applications/types";

const statuses: { value: AppRequestStatus; label: string }[] = [
  { value: "new", label: "Yeni" },
  { value: "in-progress", label: "İşlemde" },
  { value: "waiting-for-user", label: "Kullanıcıdan yanıt bekliyor" },
  { value: "resolved", label: "Tamamlandı" },
  { value: "closed", label: "Kapatıldı" },
];
const transitions: Record<AppRequestStatus, AppRequestStatus[]> = {
  new: ["in-progress", "waiting-for-user", "resolved", "closed"],
  "in-progress": ["waiting-for-user", "resolved", "closed"],
  "waiting-for-user": ["in-progress", "resolved", "closed"],
  resolved: ["in-progress", "closed"],
  closed: ["in-progress"],
};
const label = (value: AppRequestStatus) =>
  statuses.find((status) => status.value === value)?.label || value;
function formatDate(value: string) {
  const date = new Date(value);
  return value && !Number.isNaN(date.getTime())
    ? date.toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" })
    : "—";
}

export default function ApplicationRequests() {
  const [appId, setAppId] = useState("yurtpusula");
  const [requests, setRequests] = useState<AppRequest[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<AppRequestStatus>("new");
  const [note, setNote] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterType, setFilterType] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const detail = useRef<HTMLHeadingElement>(null);
  const selected = requests.find((request) => request.id === selectedId);

  useEffect(() => {
    let active = true;
    const query = new URLSearchParams({
      appId,
      page: String(page),
      limit: "10",
    });
    if (filterStatus) query.set("status", filterStatus);
    if (filterType) query.set("type", filterType);
    ApplicationAdminService.getRequests(query.toString())
      .then((result) => {
        if (!active) return;
        setRequests(result.requests);
        setTotal(result.total);
        setPages(Math.max(1, result.pages));
        setFailed(false);
      })
      .catch(() => {
        if (active) {
          setRequests([]);
          setFailed(true);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page, filterStatus, filterType, attempt, appId]);

  function open(request: AppRequest) {
    setSelectedId(request.id);
    setSelectedStatus(request.status);
    setNote(request.internalNote || "");
    setError("");
    setNotice("");
    requestAnimationFrame(() => detail.current?.focus());
  }

  function changeFilter(kind: "type" | "status", value: string) {
    if (kind === "type") setFilterType(value);
    else setFilterStatus(value);
    setPage(1);
    setSelectedId(null);
    setLoading(true);
    setError("");
    setNotice("");
  }

  function navigate(next: number) {
    setPage(next);
    setSelectedId(null);
    setLoading(true);
    setError("");
    setNotice("");
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected || saving) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const updated = await ApplicationAdminService.updateRequest(selected.id, {
        status: selectedStatus,
        internalNote: note.trim(),
      });
      setRequests((previous) =>
        previous.map((request) =>
          request.id === updated.id ? updated : request,
        ),
      );
      setSelectedStatus(updated.status);
      setNote(updated.internalNote || "");
      setNotice(
        "Talep durumu ve yönetici notu kaydedildi. Bu işlem kullanıcıya e-posta göndermez ve oyun verilerini silmez.",
      );
      if (filterStatus && updated.status !== filterStatus) {
        setSelectedId(null);
        setLoading(true);
        setAttempt((value) => value + 1);
      }
    } catch {
      setError("Talep güncellenemedi. Lütfen yeniden deneyin.");
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    if (!selected || saving) return;
    if (
      !window.confirm(
        "Bu web talebi, e-posta adresi, açıklaması ve yönetici notuyla birlikte kalıcı olarak silinecek. Bu işlem geri alınamaz ve cihazdaki oyun hesabını silmez. Devam edilsin mi?",
      )
    )
      return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await ApplicationAdminService.deleteRequest(selected.id);
      setSelectedId(null);
      setLoading(true);
      setNotice(
        "Web talep kaydı kalıcı olarak silindi. Cihazdaki oyun hesabı değiştirilmedi.",
      );
      if (requests.length === 1 && page > 1) setPage((value) => value - 1);
      else setAttempt((value) => value + 1);
    } catch {
      setError("Talep kaydı silinemedi. Lütfen yeniden deneyin.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="mx-auto max-w-6xl">
      <AdminPageHeading className="mb-3 text-3xl font-bold">
        Uygulama talepleri
      </AdminPageHeading>
      <p className="mb-6 max-w-3xl text-quiet">
        Oyun destek ve hesap/veri silme yardımı talepleri. Oyunun yerel
        profilleri cihazda tutulur; burada talep durumunu değiştirmek oyun
        hesabını uzaktan silmez.
      </p>
      <Link
        href={`/admin/dashboard/applications/${appId}`}
        className="button-secondary mb-6"
      >
        YurtPusula sayfalarını yönet
      </Link>
      <label className="mb-6 block font-semibold">Oyun<select className="form-field mt-2" value={appId} disabled={saving} onChange={event => { setAppId(event.target.value); setPage(1); setSelectedId(null); setLoading(true); }}><option value="yurtpusula">YurtPusula</option><option value="son-vagon">Son Vagon</option></select></label>
    <div className="surface-card mb-6 grid gap-4 p-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="app-request-type"
            className="mb-2 block font-semibold"
          >
            Talep türü
          </label>
          <select
            id="app-request-type"
            className="form-field"
            disabled={saving}
            value={filterType}
            onChange={(event) => changeFilter("type", event.target.value)}
          >
            <option value="">Tümü</option>
            <option value="support">Destek</option>
            <option value="deletion">Hesap / veri silme yardımı</option>
          </select>
        </div>
        <div>
          <label
            htmlFor="app-request-status"
            className="mb-2 block font-semibold"
          >
            Durum
          </label>
          <select
            id="app-request-status"
            className="form-field"
            disabled={saving}
            value={filterStatus}
            onChange={(event) => changeFilter("status", event.target.value)}
          >
            <option value="">Tümü</option>
            {statuses.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      {error && (
        <p role="alert" className="mb-4 text-danger">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="mb-4 text-ink">
          {notice}
        </p>
      )}
      {loading ? (
        <p role="status" className="surface-card p-6">
          Talepler yükleniyor…
        </p>
      ) : failed ? (
        <div role="alert" className="surface-card p-6">
          <p>Talepler yüklenemedi.</p>
          <button
            type="button"
            className="button-secondary mt-4"
            onClick={() => {
              setLoading(true);
              setAttempt((value) => value + 1);
            }}
          >
            Yeniden dene
          </button>
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm text-quiet" role="status">
            {total} talep · Sayfa {page} / {pages}
          </p>
          {requests.length === 0 ? (
            <p className="surface-card p-6 text-quiet">
              Bu filtrelere uygun talep bulunmuyor.
            </p>
          ) : (
            <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)]">
              <ul aria-label="Gelen uygulama talepleri" className="grid gap-3">
                {requests.map((request) => (
                  <li key={request.id}>
                    <button
                      type="button"
                      className={`surface-card w-full p-5 text-left ${selectedId === request.id ? "ring-2 ring-brand" : ""}`}
                      aria-pressed={selectedId === request.id}
                      disabled={saving}
                      onClick={() => open(request)}
                    >
                      <span className="mb-2 block text-xs font-semibold text-brand">
                        {request.type === "deletion"
                          ? "Hesap / veri silme yardımı"
                          : "Destek"}{" "}
                        · {label(request.status)}
                      </span>
                      <span className="block break-words font-bold">
                        {request.subject}
                      </span>
                      <span className="mt-2 block break-all text-sm text-quiet">
                        {request.email}
                      </span>
                      <time
                        dateTime={request.createdAt}
                        className="mt-2 block text-xs text-quiet"
                      >
                        {formatDate(request.createdAt)}
                      </time>
                      {request.retentionDue && (
                        <span className="mt-2 block text-xs font-semibold text-danger">
                          Saklama süresi doldu
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
              {selected ? (
                <article
                  className="surface-card min-w-0 p-5 sm:p-7"
                  aria-busy={saving}
                >
                  <p className="mb-2 text-sm font-semibold text-brand">
                    {selected.type === "deletion"
                      ? "Hesap / veri silme yardımı"
                      : "Destek"}
                  </p>
                  <h2
                    ref={detail}
                    tabIndex={-1}
                    className="break-words text-xl font-bold"
                  >
                    {selected.subject}
                  </h2>
                  <p className="mt-3 break-all text-quiet">{selected.email}</p>
                  <dl className="my-5 grid gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-quiet">Alınma zamanı</dt>
                      <dd>{formatDate(selected.createdAt)}</dd>
                    </div>
                    <div>
                      <dt className="text-quiet">Son güncelleme</dt>
                      <dd>{formatDate(selected.updatedAt)}</dd>
                    </div>
                    <div>
                      <dt className="text-quiet">Uygulama sürümü</dt>
                      <dd className="break-words">
                        {selected.appVersion || "Belirtilmedi"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-quiet">Politika sürümü</dt>
                      <dd className="break-words">
                        {selected.policyVersion || "Belirtilmedi"}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-quiet">Saklama bitişi</dt>
                      <dd>{formatDate(selected.retentionUntil)}</dd>
                    </div>
                  </dl>
                  {selected.retentionDue && (
                    <p className="mb-5 text-sm text-danger">
                      Bu kaydın saklama süresi doldu. Saklamayı gerektiren
                      geçerli bir neden yoksa talep kaydını silin.
                    </p>
                  )}
                  <div className="mb-6 whitespace-pre-wrap break-words border-y border-line py-5">
                    {selected.message}
                  </div>
                  {selected.type === "deletion" && (
                    <p className="mb-6 text-sm text-quiet">
                      Talep açıklamasını ve gerekiyorsa sahipliği doğrulayın.
                      Cihazdaki verileri bu panel silemez. Kullanıcıya verilecek
                      yardım veya web talep verileriyle ilgili işlem
                      tamamlandıktan sonra uygun durumu seçin.
                    </p>
                  )}
                  <form onSubmit={save} className="grid gap-4">
                    <fieldset disabled={saving} className="grid min-w-0 gap-4">
                      <legend className="sr-only">Talep yönetimi</legend>
                      <div>
                        <label
                          htmlFor="selected-request-status"
                          className="mb-2 block font-semibold"
                        >
                          Talep durumu
                        </label>
                        <select
                          id="selected-request-status"
                          className="form-field"
                          value={selectedStatus}
                          onChange={(event) =>
                            setSelectedStatus(
                              event.target.value as AppRequestStatus,
                            )
                          }
                        >
                          {statuses
                            .filter(
                              (status) =>
                                status.value === selected.status ||
                                transitions[selected.status].includes(
                                  status.value,
                                ),
                            )
                            .map((status) => (
                              <option key={status.value} value={status.value}>
                                {status.label}
                              </option>
                            ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="selected-request-note"
                          className="mb-2 block font-semibold"
                        >
                          Yönetici notu
                        </label>
                        <textarea
                          id="selected-request-note"
                          className="form-field"
                          rows={5}
                          maxLength={5000}
                          value={note}
                          onChange={(event) => setNote(event.target.value)}
                        />
                        <p className="mt-2 text-sm text-quiet">
                          Yalnız admin panelinde görünür; kullanıcıya
                          gönderilmez. Şifre veya doğrulama kodu kaydetmeyin.
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <button type="submit" className="button-primary">
                          {saving ? "İşleniyor…" : "Değişiklikleri kaydet"}
                        </button>
                        <button
                          type="button"
                          className="button-secondary"
                          onClick={() => setSelectedId(null)}
                        >
                          Kapat
                        </button>
                        <button
                          type="button"
                          className="button-secondary text-danger"
                          onClick={remove}
                        >
                          Talep kaydını sil
                        </button>
                      </div>
                    </fieldset>
                  </form>
                </article>
              ) : (
                <p className="surface-card p-6 text-quiet">
                  Ayrıntılarını görmek ve yönetmek için bir talep seçin.
                </p>
              )}
            </div>
          )}
          <nav
            className="mt-6 flex flex-wrap items-center justify-between gap-3"
            aria-label="Talep sayfaları"
          >
            <button
              type="button"
              className="button-secondary"
              disabled={page <= 1 || saving}
              onClick={() => navigate(page - 1)}
            >
              Önceki
            </button>
            <span className="text-sm text-quiet">
              {page} / {pages}
            </span>
            <button
              type="button"
              className="button-secondary"
              disabled={page >= pages || saving}
              onClick={() => navigate(page + 1)}
            >
              Sonraki
            </button>
          </nav>
        </>
      )}
    </section>
  );
}
