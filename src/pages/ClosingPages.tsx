import React, { useState } from 'react';
import { CheckCircle2, Copy, Home, RotateCcw } from 'lucide-react';
import { ASSESSMENT_CRITERIA } from '../data/geometryData';
import type { PageId, QuizResults, ReflectionData } from '../types/mpi';

interface ReflectionPageProps {
  reflection: ReflectionData;
  onChangeReflection: (next: ReflectionData) => void;
  quizResults: QuizResults;
}

export const ReflectionPage: React.FC<ReflectionPageProps> = ({
  reflection,
  onChangeReflection,
  quizResults,
}) => {
  const [copied, setCopied] = useState(false);

  const shapeOptions = [
    'Segitiga Sama Sisi',
    'Segitiga Sama Kaki',
    'Segitiga Siku-siku',
    'Persegi',
    'Persegi Panjang',
    'Jajargenjang',
    'Trapesium',
    'Belah Ketupat',
    'Layang-layang',
  ];

  const correctQuizCount = [quizResults.H11, quizResults.H12, quizResults.H13].filter(
    (v) => v === true
  ).length;

  const handleCopySummary = async () => {
    const summaryText = [
      `Catatan Refleksi Belajar — Jelajah Bangun Datar (Kelas 5)`,
      `Nama Siswa: ${reflection.studentName || '(Belum diisi)'}`,
      `Bangun paling mudah dikenali: ${reflection.easiestShape || '(Belum dipilih)'}`,
      `Bangun yang masih membingungkan: ${reflection.confusingShape || '(Belum dipilih)'}`,
      `Persamaan & perbedaan persegi vs persegi panjang: ${reflection.squareVsRectNote || '(Belum diisi)'}`,
      `Kuis tercapai: ${correctQuizCount}/3`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <p className="text-xs font-medium text-slate-500">H14 · Refleksi Siswa</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">Ceritakan Hasil Belajarmu</h1>
          <p className="mt-2 text-sm text-slate-600">
            Guru dapat mencatat jawaban lisan atau tulisan siswa untuk mengetahui bagian mana yang sudah dipahami
            dan bagian mana yang masih perlu bimbingan.
          </p>

          <div className="mt-6 space-y-5">
            <div>
              <label htmlFor="ref-name" className="block text-sm font-semibold text-slate-800">
                Nama Siswa / Kelompok (opsional)
              </label>
              <input
                id="ref-name"
                type="text"
                value={reflection.studentName}
                onChange={(e) => onChangeReflection({ ...reflection, studentName: e.target.value })}
                placeholder="Contoh: Kelompok 2 / Budi"
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
              />
            </div>

            <div>
              <label htmlFor="ref-easy" className="block text-sm font-semibold text-slate-800">
                1. Bangun apa yang paling mudah kamu kenali?
              </label>
              <select
                id="ref-easy"
                value={reflection.easiestShape}
                onChange={(e) => onChangeReflection({ ...reflection, easiestShape: e.target.value })}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
              >
                <option value="">-- Pilih bangun datar --</option>
                {shapeOptions.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="ref-confusing" className="block text-sm font-semibold text-slate-800">
                2. Bangun apa yang masih membingungkan?
              </label>
              <select
                id="ref-confusing"
                value={reflection.confusingShape}
                onChange={(e) => onChangeReflection({ ...reflection, confusingShape: e.target.value })}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
              >
                <option value="">-- Pilih bangun datar (atau Tidak Ada) --</option>
                <option value="Tidak ada yang membingungkan">Tidak ada yang membingungkan</option>
                {shapeOptions.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="ref-compare" className="block text-sm font-semibold text-slate-800">
                3. Jelaskan satu persamaan dan satu perbedaan antara persegi dan persegi panjang.
              </label>
              <textarea
                id="ref-compare"
                rows={3}
                value={reflection.squareVsRectNote}
                onChange={(e) =>
                  onChangeReflection({ ...reflection, squareVsRectNote: e.target.value })
                }
                placeholder="Tulis penjelasanmu berdasarkan sisi, sudut, atau kesejajaran..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm text-slate-900"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                {copied ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'Catatan Disalin!' : 'Salin Catatan Refleksi'}</span>
              </button>
              <span className="font-mono text-xs text-slate-500">
                Ringkasan Kuis: {correctQuizCount} / 3 tepat
              </span>
            </div>
          </div>
        </div>

        {/* Teacher Criteria Rubric */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <h2 className="text-lg font-bold text-slate-900">Kriteria Penilaian (Panduan Guru)</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Guru mengamati cara siswa menjelaskan alasan melalui respon lisan, tulisan, atau model kertas.
          </p>

          <div className="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-200">
            {ASSESSMENT_CRITERIA.map((row) => (
              <div key={row.aspect} className="p-3.5">
                <h3 className="text-xs font-bold text-slate-900">{row.aspect}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{row.indicator}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const ReferencesPage: React.FC = () => {
  const [schoolNote, setSchoolNote] = useState(
    'Buku Matematika Kelas V SD/MI Kurikulum Merdeka (Kemendikbudristek RI).'
  );

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <p className="text-xs font-medium text-slate-500">H15 · Referensi dan Sumber</p>
      <h1 className="mt-1 text-2xl font-bold text-slate-900">Rujukan Materi dan Aset Media</h1>
      <p className="mt-2 text-sm text-slate-600">
        Daftar rujukan kurikulum, buku ajar Matematika Kelas V, dan keterangan penggunaan aset visual pada media
        pembelajaran ini.
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="text-base font-bold text-slate-900">1. Dokumen Kurikulum &amp; Rancangan</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>
              <strong>Capaian Pembelajaran (CP):</strong> Matematika Fase B/Kelas 5 — Segitiga berdasarkan panjang sisi
              dan besar sudut; segi empat berdasarkan sisi, sudut, dan pasangan sisi sejajar.
            </li>
            <li>
              <strong>Penyusun Rancangan Storyboard:</strong> Septian Lukman H.I.P., SDN Kenduruan 1 Sukorejo.
            </li>
            <li>
              <strong>Kesepakatan Definisi:</strong> Trapesium didefinisikan memiliki satu pasang sisi sejajar secara
              konsisten di seluruh media.
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="text-base font-bold text-slate-900">2. Buku Ajar &amp; Sumber Aset Visual</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>
              <strong>Sumber Gambar Bangun &amp; Benda Nyata:</strong> Ilustrasi vektor SVG geometris presisi (tanda
              strip sisi, kotak siku-siku 90°, busur sudut, dan panah sisi sejajar) dibuat khusus untuk media ini.
            </li>
            <li>
              <strong>Ikon Antarmuka:</strong> Lucide Icons (Lisensi ISC, sumber terbuka).
            </li>
            <li>
              <strong>Narasi Audio:</strong> Sintesis suara browser (Web Speech API `id-ID`) yang membacakan teks pada
              layar.
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
        <label htmlFor="school-ref-note" className="block text-sm font-bold text-slate-900">
          Catatan Buku Matematika Sekolah (dapat disesuaikan guru):
        </label>
        <input
          id="school-ref-note"
          type="text"
          value={schoolNote}
          onChange={(e) => setSchoolNote(e.target.value)}
          className="mt-2 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-800"
        />
      </div>
    </section>
  );
};

export const CompletePage: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center sm:p-12">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
        <CheckCircle2 className="h-9 w-9" />
      </div>

      <p className="mt-4 text-xs font-medium text-slate-500">H16 · Selesai</p>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
        Hebat! Kamu telah menyelesaikan Jelajah Bangun Datar
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
        “Hebat! Kamu telah belajar mengenali dan membandingkan segitiga serta segi empat. Terus amati bentuk-bentuk di
        sekitarmu.”
      </p>

      <div className="mx-auto mt-8 grid max-w-2xl gap-3 text-left sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h2 className="text-sm font-bold text-slate-900">Segitiga</h2>
          <p className="mt-1 text-xs text-slate-600">
            3 sisi dan 3 titik sudut. Dikelompokkan menurut panjang sisi dan besar sudut.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h2 className="text-sm font-bold text-slate-900">Segi Empat</h2>
          <p className="mt-1 text-xs text-slate-600">
            4 sisi dan 4 titik sudut. Diperiksa lewat sisi sama panjang, sisi sejajar, dan sudut 90°.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h2 className="text-sm font-bold text-slate-900">Siap Diputar</h2>
          <p className="mt-1 text-xs text-slate-600">
            Bangun datar tidak berubah jenisnya saat diputar ke arah mana pun.
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => onNavigate('H05')}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Ulangi Materi</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('H02')}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Home className="h-4 w-4" />
          <span>Kembali ke Menu</span>
        </button>
      </div>
    </section>
  );
};
