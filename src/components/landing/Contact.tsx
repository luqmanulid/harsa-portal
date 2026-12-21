"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Copy,
  MapPin,
  Phone,
} from "lucide-react";

const OFFICE_ADDRESS =
  "Gedung Office 8, Level 18-A, Jalan Senopati No. 8B, Kawasan SCBD, Jakarta Selatan";
const PHONE_DISPLAY = "+62 877-7879-0064";
const WHATSAPP_NUMBER = "6287778790064";

const SERVICE_OPTIONS = [
  "Instalasi Rectifier & Battery BTS",
  "Pembangunan SPKLU Mobil Listrik",
  "Pembangunan BSS Motor Listrik",
  "Konsultasi & Maintenance",
] as const;

interface ToastState {
  message: string;
  isError: boolean;
}

interface FormErrors {
  nama?: string;
  layanan?: string;
  pesan?: string;
}

export function Contact() {
  const [nama, setNama] = useState("");
  const [perusahaan, setPerusahaan] = useState("");
  const [layanan, setLayanan] = useState("");
  const [pesan, setPesan] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  function showToast(message: string, isError = false) {
    setToast({ message, isError });
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3200);
  }

  async function copyText(text: string, successMessage: string) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        showToast(successMessage);
        return;
      }
    } catch {
      // Fallback below
    }

    const tempInput = document.createElement("textarea");
    tempInput.value = text;
    tempInput.setAttribute("readonly", "");
    tempInput.style.position = "absolute";
    tempInput.style.left = "-9999px";
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand("copy");
      showToast(successMessage);
    } catch {
      showToast("Gagal menyalin teks.", true);
    }
    document.body.removeChild(tempInput);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedNama = nama.trim();
    const trimmedPerusahaan = perusahaan.trim();
    const trimmedLayanan = layanan.trim();
    const trimmedPesan = pesan.trim();

    const nextErrors: FormErrors = {};
    if (!trimmedNama) {
      nextErrors.nama = "Nama lengkap wajib diisi.";
    }
    if (!trimmedLayanan) {
      nextErrors.layanan = "Pilih salah satu layanan proyek.";
    }
    if (!trimmedPesan) {
      nextErrors.pesan = "Detail kebutuhan atau lokasi proyek wajib diisi.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      showToast("Mohon lengkapi nama, pilihan layanan, dan pesan Anda.", true);
      return;
    }

    setErrors({});

    const lines = [
      "Halo PT. Harsa Kala Solusindo,",
      "",
      `Nama: ${trimmedNama}`,
      trimmedPerusahaan ? `Perusahaan: ${trimmedPerusahaan}` : null,
      `Layanan: ${trimmedLayanan}`,
      "",
      "Detail Kebutuhan:",
      trimmedPesan,
    ].filter((line): line is string => line !== null);

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    showToast("Membuka WhatsApp untuk mengirim pesan...");
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="kontak"
      className="py-20 sm:py-24 bg-harsa-ink bg-blueprint-dark text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-display font-bold uppercase tracking-[0.18em] text-blue-300">
                Hubungi Kami
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-2 leading-tight">
                Diskusikan Kebutuhan Proyek Anda
              </h2>
              <p className="text-slate-300 mt-3 leading-relaxed text-sm sm:text-base">
                Tim kami siap membantu perencanaan, survei lokasi, hingga
                penawaran teknis untuk proyek BTS, SPKLU, dan BSS.
              </p>
            </div>

            <div className="space-y-5">
              {/* Address Card */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-harsa-blue/25 text-blue-300 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Kantor Pusat
                    </p>
                    <address className="not-italic text-sm text-white mt-1 leading-relaxed">
                      Gedung Office 8, Level 18-A
                      <br />
                      Jalan Senopati No. 8B, Kawasan SCBD
                      <br />
                      Jakarta Selatan
                    </address>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          OFFICE_ADDRESS,
                          "Alamat kantor berhasil disalin."
                        )
                      }
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 rounded-sm"
                    >
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Salin Alamat
                    </button>
                  </div>
                </div>
              </div>

              {/* Phone / WhatsApp Card */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-harsa-blue/25 text-blue-300 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Telepon / WhatsApp
                    </p>
                    <a
                      href={`tel:+${WHATSAPP_NUMBER}`}
                      className="block font-display font-bold text-lg text-white hover:text-blue-300 transition-colors mt-1"
                    >
                      {PHONE_DISPLAY}
                    </a>
                    <div className="flex flex-wrap items-center gap-4 mt-2.5">
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                          "Halo PT. Harsa Kala Solusindo, saya ingin bertanya mengenai layanan Anda."
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                      >
                        Chat WhatsApp
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            PHONE_DISPLAY,
                            "Nomor telepon berhasil disalin."
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 rounded-sm"
                      >
                        Salin Nomor
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Elevated Form Card */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-white text-harsa-ink rounded-2xl p-6 sm:p-8 shadow-2xl space-y-5"
              noValidate
            >
              <div>
                <h3 className="font-display font-bold text-xl text-harsa-ink">
                  Formulir Konsultasi Proyek
                </h3>
                <p className="text-sm text-harsa-slate mt-1">
                  Isi detail singkat berikut, pesan Anda akan terformat otomatis
                  untuk dikirim ke WhatsApp tim kami.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="nama"
                    className="block text-xs font-semibold text-harsa-ink mb-1.5"
                  >
                    Nama Lengkap <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="nama"
                    name="nama"
                    type="text"
                    autoComplete="name"
                    required
                    value={nama}
                    onChange={(e) => {
                      setNama(e.target.value);
                      if (errors.nama) {
                        setErrors((prev) => ({ ...prev, nama: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.nama)}
                    aria-describedby={errors.nama ? "nama-error" : undefined}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-harsa-line bg-harsa-surface focus:bg-white focus:border-harsa-blue focus:ring-2 focus:ring-harsa-blue/20 outline-none text-sm transition-all"
                  />
                  {errors.nama && (
                    <p id="nama-error" className="mt-1 text-xs text-red-600">
                      {errors.nama}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="perusahaan"
                    className="block text-xs font-semibold text-harsa-ink mb-1.5"
                  >
                    Nama Perusahaan
                  </label>
                  <input
                    id="perusahaan"
                    name="perusahaan"
                    type="text"
                    autoComplete="organization"
                    value={perusahaan}
                    onChange={(e) => setPerusahaan(e.target.value)}
                    placeholder="Contoh: PT. Maju Bersama"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-harsa-line bg-harsa-surface focus:bg-white focus:border-harsa-blue focus:ring-2 focus:ring-harsa-blue/20 outline-none text-sm transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="layanan-select"
                  className="block text-xs font-semibold text-harsa-ink mb-1.5"
                >
                  Pilih Layanan <span className="text-red-500">*</span>
                </label>
                <select
                  id="layanan-select"
                  name="layanan"
                  required
                  value={layanan}
                  onChange={(e) => {
                    setLayanan(e.target.value);
                    if (errors.layanan) {
                      setErrors((prev) => ({ ...prev, layanan: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.layanan)}
                  aria-describedby={errors.layanan ? "layanan-error" : undefined}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-harsa-line bg-harsa-surface focus:bg-white focus:border-harsa-blue focus:ring-2 focus:ring-harsa-blue/20 outline-none text-sm transition-all"
                >
                  <option value="">-- Pilih kategori proyek --</option>
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.layanan && (
                  <p id="layanan-error" className="mt-1 text-xs text-red-600">
                    {errors.layanan}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="pesan"
                  className="block text-xs font-semibold text-harsa-ink mb-1.5"
                >
                  Detail Kebutuhan / Lokasi Proyek{" "}
                  <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="pesan"
                  name="pesan"
                  rows={4}
                  required
                  value={pesan}
                  onChange={(e) => {
                    setPesan(e.target.value);
                    if (errors.pesan) {
                      setErrors((prev) => ({ ...prev, pesan: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.pesan)}
                  aria-describedby={errors.pesan ? "pesan-error" : undefined}
                  placeholder="Jelaskan secara singkat lokasi, estimasi kapasitas, atau kebutuhan proyek Anda..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-harsa-line bg-harsa-surface focus:bg-white focus:border-harsa-blue focus:ring-2 focus:ring-harsa-blue/20 outline-none text-sm transition-all resize-none"
                />
                {errors.pesan && (
                  <p id="pesan-error" className="mt-1 text-xs text-red-600">
                    {errors.pesan}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-harsa-blue hover:bg-harsa-blue-dark text-white text-sm font-semibold transition-all shadow-sm hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-harsa-blue"
              >
                Kirim Pesan via WhatsApp
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-2.5 px-5 py-3 rounded-xl bg-harsa-ink text-white text-sm font-medium shadow-2xl border border-white/10 toast-show"
        >
          {toast.isError ? (
            <AlertCircle
              className="w-4 h-4 text-amber-400 shrink-0"
              aria-hidden="true"
            />
          ) : (
            <Check
              className="w-4 h-4 text-emerald-400 shrink-0"
              aria-hidden="true"
            />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </section>
  );
}
