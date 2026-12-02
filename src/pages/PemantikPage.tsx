import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Eye } from 'lucide-react';
import { EverydayObjectSvg } from '../components/EverydayObjectSvg';
import { REAL_WORLD_OBJECTS } from '../data/geometryData';

export const PemantikPage: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, 'segitiga' | 'segi-empat'>>({});
  const [showOverlayIds, setShowOverlayIds] = useState<Record<string, boolean>>({});

  const handleClassify = (id: string, choice: 'segitiga' | 'segi-empat') => {
    setAnswers((prev) => ({ ...prev, [id]: choice }));
    const obj = REAL_WORLD_OBJECTS.find((o) => o.id === id);
    if (obj && obj.shapeType === choice) {
      setShowOverlayIds((prev) => ({ ...prev, [id]: true }));
    }
  };

  const correctCount = REAL_WORLD_OBJECTS.filter((obj) => answers[obj.id] === obj.shapeType).length;

  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-slate-500">H05 · Pemantik</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              “Di sekitar kita, benda apa yang memiliki bentuk segitiga atau segi empat?”
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Benda nyata dapat memiliki bentuk yang mendekati bangun datar. Pilih bentuk bangun datar yang
              menyerupai masing-masing benda di bawah ini.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-right">
            <span className="block text-xs text-slate-500">Benda diperiksa</span>
            <span className="font-mono text-lg font-bold text-slate-900 tabular-nums">
              {correctCount} / {REAL_WORLD_OBJECTS.length}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {REAL_WORLD_OBJECTS.map((item) => {
          const selected = answers[item.id];
          const isCorrect = selected === item.shapeType;
          const isWrong = selected && selected !== item.shapeType;
          const overlayActive = !!showOverlayIds[item.id];

          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-slate-900">{item.name}</h2>
                  <button
                    type="button"
                    onClick={() =>
                      setShowOverlayIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>{overlayActive ? 'Sembunyikan Garis' : 'Lihat Garis Bentuk'}</span>
                  </button>
                </div>

                <div className="my-3 rounded-lg bg-slate-50 p-3">
                  <EverydayObjectSvg objectId={item.id} showOverlay={overlayActive} />
                </div>
              </div>

              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleClassify(item.id, 'segitiga')}
                    className={`min-h-[42px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      selected === 'segitiga'
                        ? isCorrect
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                          : 'border-amber-500 bg-amber-50 text-amber-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Segitiga
                  </button>
                  <button
                    type="button"
                    onClick={() => handleClassify(item.id, 'segi-empat')}
                    className={`min-h-[42px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      selected === 'segi-empat'
                        ? isCorrect
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                          : 'border-amber-500 bg-amber-50 text-amber-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Segi Empat
                  </button>
                </div>

                {isCorrect && (
                  <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <div>
                      <p className="font-semibold">
                        Bagus! ({item.specificShape}) — Sekarang kita periksa ciri bangunnya, bukan hanya
                        tampilannya.
                      </p>
                      <p className="mt-1 text-emerald-800">{item.description}</p>
                    </div>
                  </div>
                )}

                {isWrong && (
                  <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <div>
                      <p className="font-semibold">Coba hitung sisi dan titik sudutnya lagi.</p>
                      <p className="mt-1">{item.hint}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
