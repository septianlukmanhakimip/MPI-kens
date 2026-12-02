import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  RotateCw,
  RotateCcw,
  Eye,
  GitCompare,
} from 'lucide-react';
import { GeometryShapeSvg } from '../components/GeometryShapeSvg';
import { QUADRILATERAL_SHAPES } from '../data/geometryData';
import type { ShapeDefinition } from '../types/mpi';

export const MengenalSegiEmpatPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('persegi');
  const [openedIds, setOpenedIds] = useState<Set<string>>(() => new Set(['persegi']));
  const [rotation, setRotation] = useState<number>(0);
  const [highlightMode, setHighlightMode] = useState<'all' | 'sides' | 'angles' | 'parallel'>('all');

  const selectedShape: ShapeDefinition =
    QUADRILATERAL_SHAPES.find((s) => s.id === selectedId) ?? QUADRILATERAL_SHAPES[0];

  const handleSelectCard = (id: string) => {
    setSelectedId(id);
    setOpenedIds((prev) => new Set(prev).add(id));
    setRotation(0);
  };

  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-slate-500">H08 · Mengenal Segi Empat</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              “Segi empat adalah bangun datar yang memiliki 4 sisi dan 4 titik sudut.”
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Buka keenam kartu bangun segi empat satu per satu. Amati tanda panjang sisi, sudut siku-siku, dan sisi
              sejajarnya—lalu coba putar bangun untuk membuktikan sifatnya tetap sama.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-right">
            <span className="block text-xs text-slate-500">Kartu dibuka</span>
            <span className="font-mono text-lg font-bold text-slate-900 tabular-nums">
              {openedIds.size} / {QUADRILATERAL_SHAPES.length}
            </span>
          </div>
        </div>
      </div>

      {/* Six Cards Grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {QUADRILATERAL_SHAPES.map((shape) => {
          const isActive = shape.id === selectedShape.id;
          const isOpened = openedIds.has(shape.id);

          return (
            <button
              key={shape.id}
              type="button"
              onClick={() => handleSelectCard(shape.id)}
              className={`flex items-center gap-3.5 rounded-xl border p-4 text-left transition-all ${
                isActive
                  ? 'border-blue-600 bg-blue-50/70'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="shrink-0 rounded-lg border border-slate-100 bg-white p-1">
                <GeometryShapeSvg shape={shape} size={70} showVertexLabels={false} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="truncate text-base font-bold text-slate-900">{shape.name}</h2>
                  {isOpened && (
                    <span className="font-mono text-[11px] font-medium text-emerald-700">Dibuka</span>
                  )}
                </div>
                <p className="mt-0.5 line-clamp-2 text-xs text-slate-600">{shape.shortRule}</p>
                <p className="mt-1 font-mono text-[11px] text-slate-500">
                  {shape.sideCount} sisi · {shape.vertexCount} titik sudut
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Inspector Stage */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-medium text-slate-500">Pengamatan Visual</span>
              <h2 className="text-xl font-bold text-slate-900">{selectedShape.name}</h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setRotation((r) => (r + 45) % 360)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <RotateCw className="h-4 w-4 text-blue-600" />
                <span>Putar 45° ({rotation}°)</span>
              </button>
              {rotation !== 0 && (
                <button
                  type="button"
                  onClick={() => setRotation(0)}
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          <div className="my-4 flex flex-col items-center justify-center rounded-xl bg-slate-50 py-6">
            <GeometryShapeSvg
              shape={selectedShape}
              rotation={rotation}
              size={250}
              showGrid
              highlightFeature={highlightMode}
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-medium text-slate-500">Sorot Tanda:</span>
            {[
              { id: 'all', label: 'Semua Tanda' },
              { id: 'sides', label: 'Sisi Sama (Strip)' },
              { id: 'parallel', label: 'Sisi Sejajar (Panah)' },
              { id: 'angles', label: 'Sudut (Kotak/Busur)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setHighlightMode(tab.id as typeof highlightMode)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  highlightMode === tab.id
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Ciri Khusus {selectedShape.name}</h3>
              <span className="font-mono text-xs text-slate-500">
                {selectedShape.sideCount} sisi · {selectedShape.vertexCount} sudut
              </span>
            </div>

            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              {selectedShape.keyProperties.map((prop, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                  <span>{prop}</span>
                </li>
              ))}
            </ul>

            {selectedShape.commonMistakeNote && (
              <div className="mt-5 rounded-lg border border-blue-200 bg-blue-50/70 p-4 text-xs leading-relaxed text-slate-800">
                <p className="font-semibold text-blue-900">Perhatikan Agar Tidak Tertukar:</p>
                <p className="mt-1">{selectedShape.commonMistakeNote}</p>
              </div>
            )}
          </div>

          <div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
            Ringkasan sifat: {selectedShape.comparisonProfile.sisiSama} ·{' '}
            {selectedShape.comparisonProfile.sisiSejajar} · {selectedShape.comparisonProfile.sudutSiku}
          </div>
        </div>
      </div>
    </section>
  );
};

interface RowInput {
  sisiSama: string;
  sisiSejajar: string;
  sudutSiku: string;
}

export const CiriPerbandinganSegiEmpatPage: React.FC = () => {
  const [inspectId, setInspectId] = useState<string>('persegi');
  const [tableInputs, setTableInputs] = useState<Record<string, RowInput>>({});
  const [feedbackMsg, setFeedbackMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Side-by-side comparison lab state
  const [leftCompareId, setLeftCompareId] = useState<string>('persegi');
  const [rightCompareId, setRightCompareId] = useState<string>('persegi-panjang');
  const [leftRotation, setLeftRotation] = useState<number>(0);
  const [rightRotation, setRightRotation] = useState<number>(0);

  const inspectedShape =
    QUADRILATERAL_SHAPES.find((s) => s.id === inspectId) ?? QUADRILATERAL_SHAPES[0];

  const handleFieldChange = (
    shapeId: string,
    field: keyof RowInput,
    value: string
  ) => {
    setInspectId(shapeId);
    setTableInputs((prev) => ({
      ...prev,
      [shapeId]: {
        sisiSama: prev[shapeId]?.sisiSama ?? '',
        sisiSejajar: prev[shapeId]?.sisiSejajar ?? '',
        sudutSiku: prev[shapeId]?.sudutSiku ?? '',
        [field]: value,
      },
    }));

    const targetShape = QUADRILATERAL_SHAPES.find((s) => s.id === shapeId);
    if (!targetShape || !value) return;

    const expected = targetShape.comparisonProfile[field];
    if (value === expected) {
      setFeedbackMsg({
        ok: true,
        text: `Tepat! Pada ${targetShape.name}, sifat tersebut memang "${expected}".`,
      });
    } else {
      const hintByField =
        field === 'sisiSama'
          ? 'Periksa tanda strip hijau pada sisi-sisi gambar di atas!'
          : field === 'sisiSejajar'
          ? 'Periksa tanda panah biru pada sisi yang berhadapan!'
          : 'Periksa apakah ada tanda kotak siku-siku (90°) di keempat sudutnya!';
      setFeedbackMsg({
        ok: false,
        text: `Belum tepat untuk ${targetShape.name}. ${hintByField}`,
      });
    }
  };

  const fillCorrectTable = () => {
    const filled: Record<string, RowInput> = {};
    QUADRILATERAL_SHAPES.forEach((s) => {
      filled[s.id] = { ...s.comparisonProfile };
    });
    setTableInputs(filled);
    setFeedbackMsg({
      ok: true,
      text: 'Seluruh tabel telah terisi sesuai ciri masing-masing bangun. Amati setiap tanda pada gambar untuk memastikannya.',
    });
  };

  const resetTable = () => {
    setTableInputs({});
    setFeedbackMsg(null);
  };

  const completedRows = QUADRILATERAL_SHAPES.filter((s) => {
    const row = tableInputs[s.id];
    if (!row) return false;
    return (
      row.sisiSama === s.comparisonProfile.sisiSama &&
      row.sisiSejajar === s.comparisonProfile.sisiSejajar &&
      row.sudutSiku === s.comparisonProfile.sudutSiku
    );
  }).length;

  const leftShape =
    QUADRILATERAL_SHAPES.find((s) => s.id === leftCompareId) ?? QUADRILATERAL_SHAPES[0];
  const rightShape =
    QUADRILATERAL_SHAPES.find((s) => s.id === rightCompareId) ?? QUADRILATERAL_SHAPES[1];

  return (
    <section className="space-y-8">
      {/* Header + Live Visual Inspector */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <p className="text-xs font-medium text-slate-500">H09 · Ciri dan Perbandingan Segi Empat</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">
            Lengkapi Tabel Perbandingan Segi Empat
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Pilih sifat untuk setiap bangun pada tabel di bawah. Saat kamu memilih satu baris, gambar dan tanda
            bangun tersebut muncul di samping untuk diperiksa langsung.
          </p>

          <div className="mt-4 grid gap-2.5 text-xs text-slate-700 sm:grid-cols-2">
            <div className="rounded-lg bg-slate-50 p-3">
              <strong className="text-slate-900">Persegi:</strong> 4 sisi sama panjang, 4 sudut siku-siku.
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <strong className="text-slate-900">Persegi panjang:</strong> Sisi berhadapan sama panjang, 4 sudut
              siku-siku.
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <strong className="text-slate-900">Jajargenjang:</strong> 2 pasang sisi berhadapan sejajar &amp; sama
              panjang.
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <strong className="text-slate-900">Trapesium:</strong> Memiliki 1 pasang sisi sejajar.
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <strong className="text-slate-900">Belah ketupat:</strong> 4 sisi sama panjang, sisi berhadapan
              sejajar.
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <strong className="text-slate-900">Layang-layang:</strong> 2 pasang sisi berdekatan sama panjang.
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5">
          <div className="flex w-full items-center justify-between">
            <div>
              <span className="text-xs text-slate-500">Gambar Pemeriksa</span>
              <h2 className="text-base font-bold text-slate-900">{inspectedShape.name}</h2>
            </div>
            <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
              Lengkap: {completedRows} / 6
            </span>
          </div>
          <GeometryShapeSvg shape={inspectedShape} size={190} showGrid />
          <p className="text-center text-xs text-slate-500">
            Strip hijau = sisi sama · Panah biru = sisi sejajar · Kotak biru = sudut 90°
          </p>
        </div>
      </div>

      {/* Interactive Table */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-900">Tabel Isian Perbandingan Ciri</h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={fillCorrectTable}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Tampilkan Kunci Tabel</span>
            </button>
            <button
              type="button"
              onClick={resetTable}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Tabel</span>
            </button>
          </div>
        </div>

        {feedbackMsg && (
          <div
            className={`mb-4 flex items-start gap-2.5 rounded-lg border p-3.5 text-sm ${
              feedbackMsg.ok
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-amber-200 bg-amber-50 text-amber-900'
            }`}
          >
            {feedbackMsg.ok ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            )}
            <span>{feedbackMsg.text}</span>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                <th className="px-4 py-3">Nama Bangun</th>
                <th className="px-4 py-3">Sisi Sama Panjang</th>
                <th className="px-4 py-3">Pasangan Sisi Sejajar</th>
                <th className="px-4 py-3">Sudut Siku-siku (90°)</th>
                <th className="px-4 py-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {QUADRILATERAL_SHAPES.map((shape) => {
                const row = tableInputs[shape.id] ?? { sisiSama: '', sisiSejajar: '', sudutSiku: '' };
                const isRowComplete =
                  row.sisiSama === shape.comparisonProfile.sisiSama &&
                  row.sisiSejajar === shape.comparisonProfile.sisiSejajar &&
                  row.sudutSiku === shape.comparisonProfile.sudutSiku;

                return (
                  <tr
                    key={shape.id}
                    onClick={() => setInspectId(shape.id)}
                    className={`cursor-pointer transition-colors ${
                      inspectId === shape.id ? 'bg-blue-50/40' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="px-4 py-3 font-bold text-slate-900">{shape.name}</td>
                    <td className="px-4 py-3">
                      <select
                        aria-label={`Sisi sama panjang ${shape.name}`}
                        value={row.sisiSama}
                        onChange={(e) => handleFieldChange(shape.id, 'sisiSama', e.target.value)}
                        className={`min-h-[38px] w-full rounded-lg border px-2.5 py-1.5 text-xs ${
                          row.sisiSama === shape.comparisonProfile.sisiSama
                            ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                            : row.sisiSama
                            ? 'border-amber-400 bg-amber-50 text-amber-900'
                            : 'border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        <option value="">-- Pilih ciri sisi --</option>
                        <option value="4 sisi sama">4 sisi sama</option>
                        <option value="2 pasang berhadapan sama">2 pasang berhadapan sama</option>
                        <option value="2 pasang berdekatan sama">2 pasang berdekatan sama</option>
                        <option value="Tidak wajib sama">Tidak wajib sama</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        aria-label={`Sisi sejajar ${shape.name}`}
                        value={row.sisiSejajar}
                        onChange={(e) => handleFieldChange(shape.id, 'sisiSejajar', e.target.value)}
                        className={`min-h-[38px] w-full rounded-lg border px-2.5 py-1.5 text-xs ${
                          row.sisiSejajar === shape.comparisonProfile.sisiSejajar
                            ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                            : row.sisiSejajar
                            ? 'border-amber-400 bg-amber-50 text-amber-900'
                            : 'border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        <option value="">-- Pilih kesejajaran --</option>
                        <option value="2 pasang sejajar">2 pasang sejajar</option>
                        <option value="1 pasang sejajar">1 pasang sejajar</option>
                        <option value="Tidak ada">Tidak ada</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        aria-label={`Sudut siku-siku ${shape.name}`}
                        value={row.sudutSiku}
                        onChange={(e) => handleFieldChange(shape.id, 'sudutSiku', e.target.value)}
                        className={`min-h-[38px] w-full rounded-lg border px-2.5 py-1.5 text-xs ${
                          row.sudutSiku === shape.comparisonProfile.sudutSiku
                            ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                            : row.sudutSiku
                            ? 'border-amber-400 bg-amber-50 text-amber-900'
                            : 'border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        <option value="">-- Pilih sudut --</option>
                        <option value="4 sudut siku-siku">4 sudut siku-siku</option>
                        <option value="Tidak wajib siku-siku">Tidak wajib siku-siku</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-center font-mono text-xs">
                      {isRowComplete ? (
                        <span className="font-semibold text-emerald-700">Tepat</span>
                      ) : (
                        <span className="text-slate-400">Belum</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Side-by-side Misconception Comparison Lab */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-700">
              <GitCompare className="h-4 w-4" />
              <span>Bandingkan Dua Bangun yang Sering Tertukar</span>
            </div>
            <h2 className="mt-1 text-lg font-bold text-slate-900">
              Temukan Persamaan dan Perbedaan Sifatnya
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setLeftCompareId('persegi');
                setRightCompareId('persegi-panjang');
                setLeftRotation(0);
                setRightRotation(0);
              }}
              className="min-h-[36px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Persegi vs Persegi Panjang
            </button>
            <button
              type="button"
              onClick={() => {
                setLeftCompareId('belah-ketupat');
                setRightCompareId('jajargenjang');
                setLeftRotation(0);
                setRightRotation(0);
              }}
              className="min-h-[36px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Belah Ketupat vs Jajargenjang
            </button>
            <button
              type="button"
              onClick={() => {
                setLeftCompareId('persegi');
                setRightCompareId('belah-ketupat');
                setLeftRotation(45);
                setRightRotation(0);
              }}
              className="min-h-[36px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Persegi (Putar 45°) vs Belah Ketupat
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-6 md:grid-cols-2">
          {[
            {
              side: 'Bangun A',
              shape: leftShape,
              id: leftCompareId,
              setId: setLeftCompareId,
              rot: leftRotation,
              setRot: setLeftRotation,
            },
            {
              side: 'Bangun B',
              shape: rightShape,
              id: rightCompareId,
              setId: setRightCompareId,
              rot: rightRotation,
              setRot: setRightRotation,
            },
          ].map((panel) => (
            <div key={panel.side} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <select
                  aria-label={`Pilih ${panel.side}`}
                  value={panel.id}
                  onChange={(e) => panel.setId(e.target.value)}
                  className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-bold text-slate-900"
                >
                  {QUADRILATERAL_SHAPES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => panel.setRot((r) => (r + 45) % 360)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <RotateCw className="h-3.5 w-3.5 text-blue-600" />
                  <span>Putar ({panel.rot}°)</span>
                </button>
              </div>

              <div className="my-4 flex justify-center rounded-lg bg-white py-4">
                <GeometryShapeSvg shape={panel.shape} rotation={panel.rot} size={190} />
              </div>

              <dl className="space-y-1.5 text-xs text-slate-700">
                <div className="flex justify-between gap-2 border-b border-slate-200/70 pb-1">
                  <dt className="text-slate-500">Sisi sama panjang:</dt>
                  <dd className="font-semibold text-slate-900">{panel.shape.comparisonProfile.sisiSama}</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-200/70 pb-1">
                  <dt className="text-slate-500">Sisi sejajar:</dt>
                  <dd className="font-semibold text-slate-900">{panel.shape.comparisonProfile.sisiSejajar}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">Sudut siku-siku:</dt>
                  <dd className="font-semibold text-slate-900">{panel.shape.comparisonProfile.sudutSiku}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
