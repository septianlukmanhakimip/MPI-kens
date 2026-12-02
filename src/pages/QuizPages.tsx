import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, RotateCcw, ArrowRight, BookOpen } from 'lucide-react';
import { GeometryShapeSvg } from '../components/GeometryShapeSvg';
import { QUADRILATERAL_SHAPES, TRIANGLE_SHAPES } from '../data/geometryData';
import type { PageId, QuizResults } from '../types/mpi';

interface QuizPageProps {
  quizResults: QuizResults;
  onRecordResult: (key: keyof QuizResults, isCorrect: boolean) => void;
  onNavigate: (page: PageId) => void;
}

export const QuizH11Page: React.FC<QuizPageProps> = ({ onRecordResult, onNavigate }) => {
  const [selected, setSelected] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const options: Array<{
    key: 'A' | 'B' | 'C' | 'D';
    label: string;
    shape: (typeof QUADRILATERAL_SHAPES)[number] | (typeof TRIANGLE_SHAPES)[number];
  }> = [
    { key: 'A', label: 'Persegi', shape: QUADRILATERAL_SHAPES[0] },
    { key: 'B', label: 'Segitiga', shape: TRIANGLE_SHAPES[0] },
    { key: 'C', label: 'Trapesium', shape: QUADRILATERAL_SHAPES[3] },
    { key: 'D', label: 'Layang-layang', shape: QUADRILATERAL_SHAPES[5] },
  ];

  const isCorrect = selected === 'B';

  const handleSubmit = () => {
    if (!selected) return;
    setSubmitted(true);
    onRecordResult('H11', isCorrect);
  };

  const handleRetry = () => {
    setSelected(null);
    setSubmitted(false);
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <p className="text-xs font-medium text-slate-500">H11 · Kuis Soal 1 dari 3 · Pilihan Ganda</p>
          <h1 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
            Bangun datar yang memiliki 3 sisi dan 3 titik sudut adalah ....
          </h1>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {options.map((opt) => {
          const isPicked = selected === opt.key;
          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => {
                setSelected(opt.key);
                setSubmitted(false);
              }}
              className={`flex flex-col items-center rounded-xl border p-4 text-center transition-all ${
                isPicked
                  ? 'border-blue-600 bg-blue-50/70'
                  : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <GeometryShapeSvg
                shape={opt.shape}
                size={130}
                showVertexLabels={false}
                showTicks={false}
                showParallel={false}
                showAngles={false}
              />
              <span className="mt-2 text-base font-bold text-slate-900">
                {opt.key}. {opt.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!selected}
          onClick={handleSubmit}
          className="min-h-[44px] rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Periksa Jawaban
        </button>

        {submitted && !isCorrect && (
          <>
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Coba Lagi</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('H06')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              <BookOpen className="h-4 w-4" />
              <span>Buka Materi Segitiga (H06)</span>
            </button>
          </>
        )}
      </div>

      {submitted && (
        <div
          className={`mt-5 flex items-start gap-3 rounded-lg border p-4 text-sm ${
            isCorrect
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-amber-200 bg-amber-50 text-amber-900'
          }`}
        >
          {isCorrect ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          )}
          <div className="flex-1">
            <p className="font-bold">{isCorrect ? 'Benar!' : 'Belum tepat — coba periksa kembali.'}</p>
            <p className="mt-1">
              {isCorrect
                ? '“Tepat, segitiga memiliki tiga sisi dan tiga titik sudut.”'
                : '“Hitung jumlah sisi dan titik sudut pada setiap pilihan, lalu coba lagi.”'}
            </p>
            {isCorrect && (
              <button
                type="button"
                onClick={() => onNavigate('H12')}
                className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                <span>Lanjut ke Soal 2</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export const QuizH12Page: React.FC<QuizPageProps> = ({ onRecordResult, onNavigate }) => {
  const [choice, setChoice] = useState<'Benar' | 'Salah' | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const isCorrect = choice === 'Benar';

  const handleSubmit = () => {
    if (!choice) return;
    setSubmitted(true);
    onRecordResult('H12', isCorrect);
  };

  return (
    <section className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
        <p className="text-xs font-medium text-slate-500">H12 · Kuis Soal 2 dari 3 · Benar atau Salah</p>
        <h1 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
          Pernyataan: “Persegi dan persegi panjang sama-sama memiliki empat sudut siku-siku.”
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Amati gambar kedua bangun di samping, perhatikan kotak biru penanda sudut siku-siku (90°).
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4">
          {(['Benar', 'Salah'] as const).map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => {
                setChoice(val);
                setSubmitted(false);
              }}
              className={`min-h-[54px] rounded-xl border px-5 py-3 text-base font-bold transition-colors ${
                choice === val
                  ? 'border-blue-600 bg-blue-50 text-blue-900'
                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-white'
              }`}
            >
              {val}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!choice}
            onClick={handleSubmit}
            className="min-h-[44px] rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Periksa Jawaban
          </button>

          {submitted && !isCorrect && (
            <>
              <button
                type="button"
                onClick={() => {
                  setChoice(null);
                  setSubmitted(false);
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Coba Lagi</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('H09')}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                <BookOpen className="h-4 w-4" />
                <span>Buka Perbandingan (H09)</span>
              </button>
            </>
          )}
        </div>

        {submitted && (
          <div
            className={`mt-5 flex items-start gap-3 rounded-lg border p-4 text-sm ${
              isCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-amber-200 bg-amber-50 text-amber-900'
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            )}
            <div>
              <p className="font-bold">{isCorrect ? 'Benar!' : 'Ayo amati tanda sudutnya lagi.'}</p>
              <p className="mt-1">
                {isCorrect
                  ? '“Betul. Keduanya memiliki empat sudut siku-siku. Perhatikan juga perbedaan panjang sisinya.”'
                  : '“Amati tanda sudut pada kedua bangun. Keduanya memiliki empat sudut siku-siku.”'}
              </p>
              {isCorrect && (
                <button
                  type="button"
                  onClick={() => onNavigate('H13')}
                  className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                >
                  <span>Lanjut ke Soal 3</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div className="flex flex-col items-center justify-center rounded-lg bg-slate-50 p-3">
          <GeometryShapeSvg
            shape={QUADRILATERAL_SHAPES[0]}
            size={150}
            showVertexLabels={false}
            highlightFeature="angles"
          />
          <span className="mt-2 text-sm font-bold text-slate-900">Persegi</span>
          <span className="text-xs text-slate-500">4 sudut 90°</span>
        </div>
        <div className="flex flex-col items-center justify-center rounded-lg bg-slate-50 p-3">
          <GeometryShapeSvg
            shape={QUADRILATERAL_SHAPES[1]}
            size={150}
            showVertexLabels={false}
            highlightFeature="angles"
          />
          <span className="mt-2 text-sm font-bold text-slate-900">Persegi Panjang</span>
          <span className="text-xs text-slate-500">4 sudut 90°</span>
        </div>
      </div>
    </section>
  );
};

export const QuizH13Page: React.FC<QuizPageProps> = ({
  quizResults,
  onRecordResult,
  onNavigate,
}) => {
  const [answerText, setAnswerText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const normalized = answerText.trim().toLowerCase().replace(/\s+/g, ' ');
  const isCorrect = normalized === 'persegi';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!normalized) return;
    setSubmitted(true);
    onRecordResult('H13', isCorrect);
  };

  const correctTotal = [quizResults.H11, quizResults.H12, quizResults.H13].filter(
    (v) => v === true
  ).length;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <p className="text-xs font-medium text-slate-500">H13 · Kuis Soal 3 dari 3 · Isian Singkat</p>
          <h1 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
            Bangun segi empat yang memiliki empat sisi sama panjang dan empat sudut siku-siku adalah ....
          </h1>
        </div>
        <div className="text-right">
          <span className="block text-xs text-slate-500">Soal terjawab tepat</span>
          <span className="font-mono text-base font-bold text-slate-900 tabular-nums">{correctTotal} / 3</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 max-w-lg space-y-4">
        <div>
          <label htmlFor="isian-h13" className="block text-sm font-semibold text-slate-800">
            Ketik nama bangun datarnya:
          </label>
          <input
            id="isian-h13"
            type="text"
            value={answerText}
            onChange={(e) => {
              setAnswerText(e.target.value);
              setSubmitted(false);
            }}
            placeholder="Contoh: ..."
            className="mt-2 min-h-[48px] w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-base font-medium text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={!normalized}
            className="min-h-[44px] rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Periksa Jawaban
          </button>

          {submitted && !isCorrect && (
            <>
              <button
                type="button"
                onClick={() => {
                  setAnswerText('');
                  setSubmitted(false);
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Coba Lagi</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('H08')}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                <BookOpen className="h-4 w-4" />
                <span>Buka Kartu Segi Empat (H08)</span>
              </button>
            </>
          )}
        </div>
      </form>

      {submitted && (
        <div
          className={`mt-5 flex items-start gap-3 rounded-lg border p-4 text-sm ${
            isCorrect
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-amber-200 bg-amber-50 text-amber-900'
          }`}
        >
          {isCorrect ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          )}
          <div>
            <p className="font-bold">{isCorrect ? 'Benar!' : 'Belum tepat — periksa dua ciri sekaligus.'}</p>
            <p className="mt-1">
              {isCorrect
                ? '“Tepat. Persegi memiliki empat sisi sama panjang dan empat sudut siku-siku.”'
                : '“Periksa dua ciri sekaligus: panjang keempat sisi dan besar keempat sudut.”'}
            </p>
            {isCorrect && (
              <button
                type="button"
                onClick={() => onNavigate('H14')}
                className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                <span>Lanjut ke Refleksi</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      <p className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
        Catatan Guru: Skor kuis menjadi informasi tambahan. Guru tetap mengamati cara siswa menjelaskan alasan,
        bukan hanya jumlah jawaban benar.
      </p>
    </section>
  );
};
