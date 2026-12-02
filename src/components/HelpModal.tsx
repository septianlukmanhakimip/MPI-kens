import React from 'react';
import { X, Volume2, RotateCw, CheckCircle2 } from 'lucide-react';

interface HelpModalProps {
  open: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-modal-title"
    >
      <div className="w-full max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 id="help-modal-title" className="text-xl font-bold text-slate-900">
              Panduan dan Arti Simbol Bangun Datar
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Gunakan penanda visual berikut untuk memeriksa sifat bangun, bukan hanya tampilannya.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600"
            aria-label="Tutup Bantuan"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <svg width="48" height="32" viewBox="0 0 48 32" aria-hidden="true">
                <line x1="6" y1="16" x2="42" y2="16" stroke="#0F172A" strokeWidth="3" />
                <line x1="24" y1="8" x2="24" y2="24" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Garis Strip Sisi</h3>
                <p className="text-xs text-slate-600">Sisi dengan jumlah strip sama memiliki panjang yang sama.</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <svg width="48" height="32" viewBox="0 0 48 32" aria-hidden="true">
                <polyline points="12,26 12,8 36,8" fill="none" stroke="#0F172A" strokeWidth="3" />
                <rect x="12" y="8" width="10" height="10" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
              </svg>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Kotak Sudut Siku-siku</h3>
                <p className="text-xs text-slate-600">Menunjukkan besar sudut tepat 90° (tegak lurus).</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <svg width="48" height="32" viewBox="0 0 48 32" aria-hidden="true">
                <line x1="6" y1="10" x2="42" y2="10" stroke="#0F172A" strokeWidth="2.5" />
                <polyline points="20,5 27,10 20,15" fill="none" stroke="#2563EB" strokeWidth="2.2" />
                <line x1="6" y1="24" x2="42" y2="24" stroke="#0F172A" strokeWidth="2.5" />
                <polyline points="20,19 27,24 20,29" fill="none" stroke="#2563EB" strokeWidth="2.2" />
              </svg>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Tanda Panah Sejajar</h3>
                <p className="text-xs text-slate-600">Sisi dengan panah sama berarti sejajar (jaraknya selalu tetap).</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <svg width="48" height="32" viewBox="0 0 48 32" aria-hidden="true">
                <polyline points="10,24 24,8 40,24" fill="none" stroke="#0F172A" strokeWidth="2.5" />
                <path d="M 19 14 A 10 10 0 0 1 29 14" fill="none" stroke="#D97706" strokeWidth="2.2" />
              </svg>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Busur Sudut</h3>
                <p className="text-xs text-slate-600">Menunjukkan sudut bukan 90° (lancip &lt;90° atau tumpul &gt;90°).</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-700">
          <div className="flex items-center gap-2.5">
            <RotateCw className="h-4 w-4 shrink-0 text-blue-600" />
            <span>Gunakan tombol putar untuk membuktikan bahwa bangun yang diputar tidak berubah jenisnya.</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Volume2 className="h-4 w-4 shrink-0 text-blue-600" />
            <span>Tekan tombol Dengarkan Narasi di atas layar untuk mendengarkan teks yang tampil.</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>Jika jawaban belum tepat pada kuis atau latihan, kamu boleh mencoba ulang tanpa penalti.</span>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            Mengerti, Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
