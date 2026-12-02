import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { GeometryShapeSvg } from '../components/GeometryShapeSvg';
import { QUADRILATERAL_SHAPES, TRIANGLE_SHAPES } from '../data/geometryData';
import type { PageId } from '../types/mpi';

export const SummaryPage: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => {
  return (
    <section className="space-y-8">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-xs font-medium text-slate-500">H10 · Rangkuman</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">Peta Konsep dan Ringkasan Ciri Bangun</h1>
        <p className="mt-3 rounded-lg bg-slate-50 p-4 text-base leading-relaxed text-slate-800">
          “Segitiga memiliki 3 sisi dan 3 titik sudut. Segi empat memiliki 4 sisi dan 4 titik sudut. Bangun datar
          dibedakan melalui sifat sisi, sudut, dan kesejajaran.”
        </p>

        {/* Concept Map Tree */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-6">
          <div className="mx-auto max-w-xs rounded-lg border border-slate-900 bg-slate-900 px-4 py-2.5 text-center text-sm font-bold text-white">
            Bangun Datar (Sisi Lurus)
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-900">Segitiga (3 Sisi · 3 Titik Sudut)</h2>
                <GeometryShapeSvg shape={TRIANGLE_SHAPES[0]} size={48} showVertexLabels={false} showTicks={false} showAngles={false} />
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold text-blue-700">Menurut Panjang Sisi</h3>
                  <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                    <li>• Sama sisi (3 sisi sama)</li>
                    <li>• Sama kaki (2 sisi sama)</li>
                    <li>• Sembarang (semua beda)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-blue-700">Menurut Besar Sudut</h3>
                  <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                    <li>• Lancip (semua &lt; 90°)</li>
                    <li>• Siku-siku (satu = 90°)</li>
                    <li>• Tumpul (satu &gt; 90°)</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-900">Segi Empat (4 Sisi · 4 Titik Sudut)</h2>
                <GeometryShapeSvg shape={QUADRILATERAL_SHAPES[0]} size={48} showVertexLabels={false} showTicks={false} showAngles={false} showParallel={false} />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                Dibedakan berdasarkan kesamaan panjang sisi, banyaknya pasangan sisi sejajar, dan keberadaan empat
                sudut siku-siku:
              </p>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-slate-800">
                <span>1. Persegi</span>
                <span>2. Persegi Panjang</span>
                <span>3. Jajargenjang</span>
                <span>4. Trapesium</span>
                <span>5. Belah Ketupat</span>
                <span>6. Layang-layang</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ringkasan Keenam Segi Empat */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-slate-900">Ringkasan Ciri Keenam Segi Empat</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {QUADRILATERAL_SHAPES.map((shape) => (
            <div key={shape.id} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="shrink-0 rounded-lg border border-slate-200 bg-white p-1">
                <GeometryShapeSvg shape={shape} size={74} showVertexLabels={false} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">{shape.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{shape.shortRule}</p>
                <p className="mt-1.5 font-mono text-[11px] text-slate-500">
                  {shape.comparisonProfile.sisiSejajar}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('H06')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <BookOpen className="h-4 w-4" />
              <span>Pelajari lagi: Segitiga (H06)</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('H08')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <BookOpen className="h-4 w-4" />
              <span>Pelajari lagi: Segi Empat (H08)</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('H11')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Sudah paham, Lanjut ke Kuis</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
