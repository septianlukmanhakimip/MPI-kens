import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  GitCompare,
  HelpCircle,
  Layers,
  ListChecks,
  MessageSquareText,
  RotateCcw,
  RotateCw,
  Shapes,
  Sparkles,
  Target,
  Triangle,
  Volume2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { GeometryShapeSvg } from '../components/GeometryShapeSvg';
import { QUADRILATERAL_SHAPES, TRIANGLE_SHAPES } from '../data/geometryData';
import type { PageId } from '../types/mpi';

interface IntroPageProps {
  onNavigate: (page: PageId) => void;
  onNarrate: (text: string) => void;
}

export const CoverPage: React.FC<IntroPageProps> = ({ onNavigate, onNarrate }) => {
  const [heroRotation, setHeroRotation] = useState(0);
  const samaSisi = TRIANGLE_SHAPES[0];
  const persegi = QUADRILATERAL_SHAPES[0];
  const jajar = QUADRILATERAL_SHAPES[2];
  const layang = QUADRILATERAL_SHAPES[5];

  return (
    <section className="grid items-stretch gap-8 lg:grid-cols-12">
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 lg:col-span-6 lg:p-10">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Matematika Fase B · Kelas 5 Sekolah Dasar · SDN Kenduruan 1 Sukorejo
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Jelajah Bangun Datar
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Ayo mengenali dan membandingkan segitiga serta segi empat!
          </p>

          <div className="mt-8 space-y-3 border-t border-slate-100 pt-6 text-sm text-slate-600">
            <p>
              Media ini membantumu memeriksa sifat bangun datar melalui tanda panjang sisi, besar sudut, dan
              pasangan sisi sejajar—bukan hanya menebak dari tampilannya.
            </p>
            <p className="text-xs text-slate-500">
              Dapat digunakan belajar mandiri maupun proyeksi bersama di kelas (20–25 menit).
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('H02')}
            className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-blue-600 px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            <span>Mulai</span>
            <ArrowRight className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              onNarrate(
                'Jelajah Bangun Datar. Ayo mengenali dan membandingkan segitiga serta segi empat! Tekan tombol Mulai untuk menuju menu pembelajaran.'
              )
            }
            className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            <Volume2 className="h-4 w-4 text-blue-600" />
            <span>Dengarkan Judul</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-100/70 p-6 lg:col-span-6 lg:p-8">
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm font-semibold text-slate-700">
            Contoh Bangun Datar yang Akan Dijelajahi
          </span>
          <button
            type="button"
            onClick={() => setHeroRotation((prev) => (prev + 45) % 360)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCw className="h-3.5 w-3.5 text-blue-600" />
            <span>Putar Susunan ({heroRotation}°)</span>
          </button>
        </div>

        <div className="my-6 grid grid-cols-2 gap-4">
          <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4">
            <GeometryShapeSvg
              shape={samaSisi}
              rotation={heroRotation}
              size={140}
              showVertexLabels={false}
              fillColor="#EFF6FF"
            />
            <span className="mt-2 text-sm font-semibold text-slate-800">Segitiga Sama Sisi</span>
            <span className="text-xs text-slate-500">3 sisi · 3 sudut</span>
          </div>

          <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4">
            <GeometryShapeSvg
              shape={persegi}
              rotation={heroRotation}
              size={140}
              showVertexLabels={false}
              fillColor="#ECFDF5"
            />
            <span className="mt-2 text-sm font-semibold text-slate-800">Persegi</span>
            <span className="text-xs text-slate-500">4 sisi sama · 4 siku-siku</span>
          </div>

          <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4">
            <GeometryShapeSvg
              shape={jajar}
              rotation={heroRotation}
              size={140}
              showVertexLabels={false}
              fillColor="#FEF3C7"
            />
            <span className="mt-2 text-sm font-semibold text-slate-800">Jajargenjang</span>
            <span className="text-xs text-slate-500">2 pasang sisi sejajar</span>
          </div>

          <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4">
            <GeometryShapeSvg
              shape={layang}
              rotation={heroRotation}
              size={140}
              showVertexLabels={false}
              fillColor="#F1F5F9"
            />
            <span className="mt-2 text-sm font-semibold text-slate-800">Layang-layang</span>
            <span className="text-xs text-slate-500">2 pasang sisi berdekatan sama</span>
          </div>
        </div>

        <p className="text-xs text-slate-600">
          Coba klik <strong className="font-semibold text-slate-800">Putar Susunan</strong>: meski arahnya berubah,
          tanda sisi dan sudut tetap sama.
        </p>
      </div>
    </section>
  );
};

interface MenuItem {
  id: PageId;
  label: string;
  desc: string;
  code: string;
  icon: React.ReactNode;
}

export const MenuPage: React.FC<{ onNavigate: (page: PageId) => void; visitedPages: Set<PageId> }> = ({
  onNavigate,
  visitedPages,
}) => {
  const primaryMenu: MenuItem[] = [
    {
      id: 'H03',
      label: 'Petunjuk',
      desc: 'Cara mengamati tanda sisi, sudut, dan kesejajaran.',
      code: 'H03',
      icon: <HelpCircle className="h-5 w-5 text-blue-600" />,
    },
    {
      id: 'H04',
      label: 'Tujuan',
      desc: 'Target kemampuan yang akan kamu capai setelah belajar.',
      code: 'H04',
      icon: <Target className="h-5 w-5 text-blue-600" />,
    },
    {
      id: 'H06',
      label: 'Mengenal Segitiga',
      desc: 'Klasifikasi segitiga menurut panjang sisi dan besar sudut.',
      code: 'H06',
      icon: <Triangle className="h-5 w-5 text-blue-600" />,
    },
    {
      id: 'H08',
      label: 'Mengenal Segi Empat',
      desc: 'Persegi, persegi panjang, jajargenjang, trapesium, belah ketupat, dan layang-layang.',
      code: 'H08',
      icon: <Shapes className="h-5 w-5 text-blue-600" />,
    },
    {
      id: 'H09',
      label: 'Bandingkan Bangun',
      desc: 'Tabel ciri dan perbandingan bangun agar tidak tertukar.',
      code: 'H09',
      icon: <GitCompare className="h-5 w-5 text-blue-600" />,
    },
    {
      id: 'H11',
      label: 'Kuis',
      desc: 'Tiga soal cek pemahaman dengan umpan balik penjelas.',
      code: 'H11–H13',
      icon: <ListChecks className="h-5 w-5 text-blue-600" />,
    },
    {
      id: 'H14',
      label: 'Refleksi',
      desc: 'Catat bangun yang sudah dikuasai dan jelaskan perbedaannya.',
      code: 'H14',
      icon: <MessageSquareText className="h-5 w-5 text-blue-600" />,
    },
  ];

  const supportingMenu: MenuItem[] = [
    {
      id: 'H05',
      label: 'Pemantik Benda Sekitar',
      desc: 'Temukan bentuk segitiga dan segi empat pada benda nyata.',
      code: 'H05',
      icon: <Compass className="h-4 w-4 text-slate-600" />,
    },
    {
      id: 'H07',
      label: 'Bandingkan Segitiga',
      desc: 'Cocokkan nama segitiga dengan ciri sisi dan sudutnya.',
      code: 'H07',
      icon: <Layers className="h-4 w-4 text-slate-600" />,
    },
    {
      id: 'H10',
      label: 'Rangkuman',
      desc: 'Peta konsep dan ringkasan seluruh ciri bangun datar.',
      code: 'H10',
      icon: <BookOpen className="h-4 w-4 text-slate-600" />,
    },
    {
      id: 'H15',
      label: 'Referensi',
      desc: 'Sumber buku ajar, kurikulum, dan keterangan aset.',
      code: 'H15',
      icon: <Sparkles className="h-4 w-4 text-slate-600" />,
    },
  ];

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-medium text-slate-500">H02 · Navigasi Utama</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">Menu Pembelajaran</h1>
          <p className="mt-1 text-sm text-slate-600">
            Ikuti urutan dari Petunjuk hingga Refleksi, atau langsung pilih materi yang ingin dipelajari.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('H03')}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <span>Mulai dari Petunjuk</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {primaryMenu.map((item) => {
          const isVisited = visitedPages.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-all hover:border-blue-400 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                    {item.icon}
                  </div>
                  <span className="font-mono text-xs text-slate-500">
                    {item.code} {isVisited ? '· Dibuka' : ''}
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-blue-700">
                  {item.label}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-blue-600">
                <span>Buka halaman</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </button>
          );
        })}
      </div>

      <div className="border-t border-slate-200 pt-6">
        <h2 className="text-sm font-semibold text-slate-700">Halaman Pendukung &amp; Rangkuman</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {supportingMenu.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3.5 text-left transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              <div className="mt-0.5 shrink-0">{item.icon}</div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold text-slate-900">{item.label}</span>
                  <span className="font-mono text-[11px] text-slate-400">· {item.code}</span>
                </div>
                <p className="mt-0.5 text-xs text-slate-600">{item.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export const GuidePage: React.FC<IntroPageProps> = ({ onNavigate, onNarrate }) => {
  const sampleSquare = QUADRILATERAL_SHAPES[0];
  const [rotation, setRotation] = useState(0);
  const [selectedTraits, setSelectedTraits] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);

  const traitOptions = [
    { id: '4-sisi-sama', label: '4 sisi sama panjang', correct: true },
    { id: '4-siku', label: '4 sudut siku-siku (90°)', correct: true },
    { id: '3-sisi', label: 'Hanya memiliki 3 sisi', correct: false },
  ];

  const toggleTrait = (id: string) => {
    setChecked(false);
    setSelectedTraits((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const resetSimulation = () => {
    setRotation(0);
    setSelectedTraits([]);
    setChecked(false);
    onNarrate(
      'Amati gambar. Perhatikan jumlah sisi, titik sudut, panjang sisi, besar sudut, dan sisi sejajar. Pilih jawaban atau seret kartu sesuai instruksi.'
    );
  };

  const isAllCorrect =
    selectedTraits.includes('4-sisi-sama') &&
    selectedTraits.includes('4-siku') &&
    !selectedTraits.includes('3-sisi');

  return (
    <section className="grid gap-8 lg:grid-cols-12">
      <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-medium text-slate-500">Simulasi Singkat Memilih Ciri Bangun</p>
            <h2 className="text-lg font-bold text-slate-900">Coba Amati Tanda pada Bangun Persegi</h2>
          </div>
          <button
            type="button"
            onClick={() => setRotation((r) => (r + 45) % 360)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCw className="h-4 w-4 text-blue-600" />
            <span>Putar ({rotation}°)</span>
          </button>
        </div>

        <div className="my-4 flex flex-col items-center justify-center rounded-xl bg-slate-50 py-6">
          <GeometryShapeSvg shape={sampleSquare} rotation={rotation} size={230} showGrid />
          <p className="mt-2 text-xs text-slate-500">
            Perhatikan 4 tanda strip hijau (sisi sama panjang), kotak biru (sudut 90°), dan panah sejajar.
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div>
          <p className="text-xs font-medium text-slate-500">H03 · Panduan Penggunaan</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">Cara Belajar di Media Ini</h1>
          <p className="mt-3 rounded-lg bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
            “Amati gambar. Perhatikan jumlah sisi, titik sudut, panjang sisi, besar sudut, dan sisi sejajar. Pilih
            jawaban atau seret kartu sesuai instruksi.”
          </p>

          <div className="mt-5">
            <p className="text-sm font-semibold text-slate-900">
              Latihan Coba: Pilih ciri yang sesuai dengan gambar persegi di samping!
            </p>
            <div className="mt-3 space-y-2.5">
              {traitOptions.map((opt) => {
                const active = selectedTraits.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleTrait(opt.id)}
                    className={`flex min-h-[44px] w-full items-center justify-between rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                      active
                        ? 'border-blue-600 bg-blue-50 text-blue-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className="font-mono text-xs">{active ? 'Dipilih' : 'Pilih'}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setChecked(true)}
                className="min-h-[44px] rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Periksa Pilihan
              </button>
              <button
                type="button"
                onClick={resetSimulation}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Ulangi Petunjuk</span>
              </button>
            </div>

            {checked && (
              <div
                className={`mt-4 flex items-start gap-2.5 rounded-lg border p-3.5 text-sm ${
                  isAllCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-amber-200 bg-amber-50 text-amber-900'
                }`}
              >
                {isAllCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                )}
                <div>
                  <p className="font-semibold">
                    {isAllCorrect ? 'Tepat sekali!' : 'Ayo periksa tanda pada gambar lagi.'}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    {isAllCorrect
                      ? 'Persegi memiliki 4 sisi sama panjang (tanda strip) dan 4 sudut siku-siku (tanda kotak 90°).'
                      : 'Hitung jumlah sisinya (ada 4), lalu lihat tanda strip pada sisi dan kotak 90° pada keempat sudutnya.'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => onNavigate('H04')}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <span>Lanjut ke Tujuan Pembelajaran</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export const ObjectivePage: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 lg:p-10">
      <div className="max-w-3xl">
        <p className="text-xs font-medium text-slate-500">H04 · Tujuan Pembelajaran</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
          Apa yang Akan Kita Capai Hari Ini?
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-700">
          “Setelah belajar, kamu dapat mengenali jenis segitiga dan segi empat serta menjelaskan persamaan dan
          perbedaannya.”
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="flex items-center gap-5 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <GeometryShapeSvg shape={TRIANGLE_SHAPES[0]} size={120} showVertexLabels={false} />
          <div>
            <h2 className="text-base font-bold text-slate-900">1. Mengenal Segitiga</h2>
            <p className="mt-1 text-sm text-slate-600">
              Mengelompokkan segitiga menurut panjang sisi (sama sisi, sama kaki, sembarang) dan menurut besar sudut
              (lancip, siku-siku, tumpul).
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <GeometryShapeSvg shape={QUADRILATERAL_SHAPES[4]} size={120} showVertexLabels={false} />
          <div>
            <h2 className="text-base font-bold text-slate-900">2. Membandingkan Segi Empat</h2>
            <p className="mt-1 text-sm text-slate-600">
              Memeriksa sifat sisi, sudut, dan kesejajaran pada persegi, persegi panjang, jajargenjang, trapesium,
              belah ketupat, dan layang-layang.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
        <p className="text-sm text-slate-500">Waktu belajar perkiraan: 20–25 menit · Coba tanpa takut salah.</p>
        <button
          type="button"
          onClick={() => onNavigate('H05')}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-blue-600 px-7 py-3 text-base font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          <span>Saya siap belajar</span>
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
};
