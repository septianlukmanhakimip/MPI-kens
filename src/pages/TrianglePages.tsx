import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, RotateCw, RotateCcw, Sparkles } from 'lucide-react';
import { GeometryShapeSvg } from '../components/GeometryShapeSvg';
import { TRIANGLE_SHAPES } from '../data/geometryData';
import type { ShapeDefinition } from '../types/mpi';

export const MengenalSegitigaPage: React.FC = () => {
  const [groupMode, setGroupMode] = useState<'sisi' | 'sudut'>('sisi');
  const sideTriangles = TRIANGLE_SHAPES.filter((s) => s.category === 'segitiga-sisi');
  const angleTriangles = TRIANGLE_SHAPES.filter((s) => s.category === 'segitiga-sudut');

  const activeList = groupMode === 'sisi' ? sideTriangles : angleTriangles;
  const [selectedId, setSelectedId] = useState<string>('segitiga-sama-sisi');
  const [rotation, setRotation] = useState<number>(0);

  // Tantangan: pilih segitiga sama sisi
  const [challengeChoice, setChallengeChoice] = useState<string | null>(null);

  const selectedShape: ShapeDefinition =
    TRIANGLE_SHAPES.find((s) => s.id === selectedId) ?? activeList[0];

  const handleSwitchMode = (mode: 'sisi' | 'sudut') => {
    setGroupMode(mode);
    setSelectedId(mode === 'sisi' ? sideTriangles[0].id : angleTriangles[0].id);
    setRotation(0);
  };

  const challengeOptions = [
    {
      id: 'opt-kaki',
      shape: TRIANGLE_SHAPES[1], // Sama kaki
      rotation: 0,
      label: 'Bangun 1',
      isCorrect: false,
    },
    {
      id: 'opt-samasisi',
      shape: TRIANGLE_SHAPES[0], // Sama sisi (rotated 45 deg to test property recognition!)
      rotation: 45,
      label: 'Bangun 2',
      isCorrect: true,
    },
    {
      id: 'opt-sembarang',
      shape: TRIANGLE_SHAPES[2], // Sembarang
      rotation: 90,
      label: 'Bangun 3',
      isCorrect: false,
    },
  ];

  return (
    <section className="space-y-8">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-xs font-medium text-slate-500">H06 · Mengenal Segitiga</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          “Segitiga adalah bangun datar yang memiliki 3 sisi dan 3 titik sudut.”
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Pengelompokan segitiga dibagi menjadi dua cara yang berbeda: <strong>menurut panjang sisi</strong> dan{' '}
          <strong>menurut besar sudut</strong>. Pilih cara pengelompokan, lalu klik setiap kartu untuk melihat
          cirinya.
        </p>

        {/* Two separate grouping tabs as explicitly mandated in Storyboard Section H */}
        <div className="mt-5 inline-flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => handleSwitchMode('sisi')}
            className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              groupMode === 'sisi'
                ? 'bg-white text-blue-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            1. Menurut Panjang Sisi
          </button>
          <button
            type="button"
            onClick={() => handleSwitchMode('sudut')}
            className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              groupMode === 'sudut'
                ? 'bg-white text-blue-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            2. Menurut Besar Sudut
          </button>
        </div>
      </div>

      {/* Cards + Inspector Split */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <h2 className="text-sm font-semibold text-slate-700">
            {groupMode === 'sisi'
              ? 'Pilih Kartu Segitiga Menurut Panjang Sisi:'
              : 'Pilih Kartu Segitiga Menurut Besar Sudut:'}
          </h2>
          {activeList.map((shape) => {
            const isActive = shape.id === selectedShape.id;
            return (
              <button
                key={shape.id}
                type="button"
                onClick={() => setSelectedId(shape.id)}
                className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all ${
                  isActive
                    ? 'border-blue-600 bg-blue-50/70'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="shrink-0 rounded-lg border border-slate-100 bg-white p-1.5">
                  <GeometryShapeSvg shape={shape} size={76} showVertexLabels={false} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{shape.name}</h3>
                  <p className="mt-0.5 text-sm text-slate-600">{shape.shortRule}</p>
                  <p className="mt-1 font-mono text-xs text-slate-500">
                    {shape.sideCount} sisi · {shape.vertexCount} titik sudut
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-medium text-slate-500">
                {groupMode === 'sisi' ? 'Pengelompokan Panjang Sisi' : 'Pengelompokan Besar Sudut'}
              </span>
              <h2 className="text-xl font-bold text-slate-900">{selectedShape.name}</h2>
            </div>

            <div className="flex items-center gap-2">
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

          <div className="my-4 flex flex-col items-center justify-center rounded-xl bg-slate-50 py-5">
            <GeometryShapeSvg
              shape={selectedShape}
              rotation={rotation}
              size={250}
              showGrid
              highlightFeature={groupMode === 'sisi' ? 'sides' : 'angles'}
            />
            <p className="mt-2 text-xs text-slate-500">
              {groupMode === 'sisi'
                ? 'Tanda garis strip hijau menunjukkan sisi yang sama panjang.'
                : 'Tanda kotak 90° atau busur sudut membantu mengenali jenis sudut.'}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Ciri-ciri Utama:</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
              {selectedShape.keyProperties.map((prop, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                  <span>{prop}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Tantangan H06: Pilih Segitiga Sama Sisi */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-700">
              <Sparkles className="h-4 w-4" />
              <span>Tantangan Segitiga</span>
            </div>
            <h2 className="mt-1 text-lg font-bold text-slate-900">
              Manakah yang merupakan Segitiga Sama Sisi?
            </h2>
            <p className="text-sm text-slate-600">
              Periksa tanda strip panjang sisi pada setiap gambar (bangun bisa dalam posisi miring!).
            </p>
          </div>
          {challengeChoice && (
            <button
              type="button"
              onClick={() => setChallengeChoice(null)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Coba Pilih Lagi</span>
            </button>
          )}
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {challengeOptions.map((opt) => {
            const isPicked = challengeChoice === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setChallengeChoice(opt.id)}
                className={`flex flex-col items-center rounded-xl border p-4 transition-all ${
                  isPicked
                    ? opt.isCorrect
                      ? 'border-emerald-600 bg-emerald-50'
                      : 'border-amber-500 bg-amber-50'
                    : 'border-slate-200 bg-slate-50/70 hover:border-blue-400 hover:bg-white'
                }`}
              >
                <GeometryShapeSvg
                  shape={opt.shape}
                  rotation={opt.rotation}
                  size={150}
                  showVertexLabels={false}
                  showAngles={false}
                />
                <span className="mt-2 text-sm font-bold text-slate-900">{opt.label}</span>
              </button>
            );
          })}
        </div>

        {challengeChoice && (
          <div
            className={`mt-4 flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
              challengeChoice === 'opt-samasisi'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-amber-200 bg-amber-50 text-amber-900'
            }`}
          >
            {challengeChoice === 'opt-samasisi' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            )}
            <div>
              <p className="font-semibold">
                {challengeChoice === 'opt-samasisi'
                  ? 'Benar! Bangun 2 adalah Segitiga Sama Sisi.'
                  : 'Belum tepat. Ayo amati lagi tanda strip panjang sisinya.'}
              </p>
              <p className="mt-1 text-xs leading-relaxed">
                {challengeChoice === 'opt-samasisi'
                  ? 'Bangun 2 memiliki 3 sisi dan ketiga sisinya diberi tanda strip satu yang sama panjang, walaupun posisinya diputar 45°.'
                  : challengeChoice === 'opt-kaki'
                  ? 'Bangun 1 hanya memiliki 2 sisi sama panjang (segitiga sama kaki), sisi bawahnya tidak sama panjang.'
                  : 'Bangun 3 memiliki tanda strip yang berbeda pada ketiga sisinya (1, 2, dan 3 strip), sehingga ketiganya tidak sama panjang (segitiga sembarang).'}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

interface MatchPair {
  id: string;
  name: string;
  clue: string;
}

const MATCH_PAIRS: MatchPair[] = [
  { id: 'sama-sisi', name: 'Segitiga Sama Sisi', clue: 'Memiliki 3 sisi sama panjang.' },
  { id: 'sama-kaki', name: 'Segitiga Sama Kaki', clue: 'Memiliki 2 sisi sama panjang.' },
  { id: 'sembarang', name: 'Segitiga Sembarang', clue: 'Tidak memiliki sisi sama panjang.' },
  { id: 'lancip', name: 'Segitiga Lancip', clue: 'Semua sudut kurang dari 90°.' },
  { id: 'siku-siku', name: 'Segitiga Siku-siku', clue: 'Memiliki satu sudut tepat 90°.' },
  { id: 'tumpul', name: 'Segitiga Tumpul', clue: 'Memiliki satu sudut lebih dari 90°.' },
];

export const MembandingkanSegitigaPage: React.FC = () => {
  const [selectedClueId, setSelectedClueId] = useState<string | null>(null);
  const [matchedMap, setMatchedMap] = useState<Record<string, string>>({});
  const [matchFeedback, setMatchFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  // Shuffled fixed order for clues so it's an engaging puzzle
  const clueOrder = ['siku-siku', 'sama-sisi', 'tumpul', 'sembarang', 'lancip', 'sama-kaki'];

  const handleAssignName = (nameId: string) => {
    if (!selectedClueId) {
      setMatchFeedback({
        ok: false,
        msg: 'Pilih dulu salah satu kartu ciri di sebelah kiri, lalu klik nama segitiga yang sesuai.',
      });
      return;
    }

    if (selectedClueId === nameId) {
      setMatchedMap((prev) => ({ ...prev, [nameId]: selectedClueId }));
      const pair = MATCH_PAIRS.find((p) => p.id === nameId);
      setMatchFeedback({
        ok: true,
        msg: `Tepat! ${pair?.name}: ${pair?.clue}`,
      });
      setSelectedClueId(null);
    } else {
      setMatchFeedback({
        ok: false,
        msg: 'Pasangan belum tepat. Periksa kembali tabel perbandingan di atas lalu coba lagi tanpa penalti!',
      });
    }
  };

  const resetMatching = () => {
    setMatchedMap({});
    setSelectedClueId(null);
    setMatchFeedback(null);
  };

  const matchedCount = Object.keys(matchedMap).length;

  return (
    <section className="space-y-8">
      {/* Visual Table */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-xs font-medium text-slate-500">H07 · Membandingkan Segitiga</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">Tabel Perbandingan Jenis Segitiga</h1>
        <p className="mt-2 text-sm text-slate-600">
          Klasifikasi berdasarkan <strong>sisi</strong> dan <strong>sudut</strong> merupakan dua cara berbeda,
          sehingga satu segitiga dapat masuk satu kategori dari masing-masing cara.
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-lg border border-slate-200">
            <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
              <h2 className="text-sm font-bold text-slate-900">A. Berdasarkan Panjang Sisi</h2>
            </div>
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Sama Sisi</td>
                  <td className="px-4 py-3 text-slate-600">Memiliki 3 sisi sama panjang.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Sama Kaki</td>
                  <td className="px-4 py-3 text-slate-600">Memiliki 2 sisi sama panjang.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Sembarang</td>
                  <td className="px-4 py-3 text-slate-600">Tidak memiliki sisi sama panjang.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="overflow-hidden rounded-lg border border-slate-200">
            <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
              <h2 className="text-sm font-bold text-slate-900">B. Berdasarkan Besar Sudut</h2>
            </div>
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Lancip</td>
                  <td className="px-4 py-3 text-slate-600">Semua sudut kurang dari 90°.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Siku-siku</td>
                  <td className="px-4 py-3 text-slate-600">Memiliki satu sudut tepat 90°.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Tumpul</td>
                  <td className="px-4 py-3 text-slate-600">Memiliki satu sudut lebih dari 90°.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Conceptual dual-classification note */}
        <div className="mt-5 rounded-lg border border-blue-200 bg-blue-50/60 p-4 text-sm text-slate-800">
          <p className="font-semibold text-blue-900">Contoh Gabungan Dua Kategori:</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-700">
            • <strong>Segitiga Sama Sisi</strong> selalu termasuk <strong>Segitiga Lancip</strong> (ketiga sudutnya
            60° &lt; 90°). <br />• Penggaris segitiga siku-siku yang dua sisinya sama panjang disebut{' '}
            <strong>Segitiga Siku-siku Sama Kaki</strong>.
          </p>
        </div>
      </div>

      {/* Matching Exercise */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Aktivitas: Cocokkan Nama dan Ciri Segitiga</h2>
            <p className="text-sm text-slate-600">
              1) Klik kartu ciri di sebelah kiri, lalu 2) klik nama segitiga yang sesuai di sebelah kanan.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-semibold text-slate-700 tabular-nums">
              Cocok: {matchedCount} / {MATCH_PAIRS.length}
            </span>
            <button
              type="button"
              onClick={resetMatching}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Ulangi</span>
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-6 md:grid-cols-2">
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-slate-500">Kartu Ciri Segitiga</p>
            {clueOrder.map((clueId) => {
              const pair = MATCH_PAIRS.find((p) => p.id === clueId)!;
              const isMatched = Boolean(matchedMap[clueId]);
              const isSelected = selectedClueId === clueId;
              return (
                <button
                  key={clueId}
                  type="button"
                  disabled={isMatched}
                  onClick={() => setSelectedClueId(clueId)}
                  className={`flex min-h-[48px] w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                    isMatched
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : isSelected
                      ? 'border-blue-600 bg-blue-50 font-semibold text-blue-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{pair.clue}</span>
                  {isMatched && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-slate-500">Nama Segitiga</p>
            {MATCH_PAIRS.map((pair) => {
              const isMatched = Boolean(matchedMap[pair.id]);
              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleAssignName(pair.id)}
                  className={`flex min-h-[48px] w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                    isMatched
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-slate-200 bg-slate-50 text-slate-900 hover:border-blue-400 hover:bg-white'
                  }`}
                >
                  <span>{pair.name}</span>
                  <span className="font-mono text-xs font-normal text-slate-500">
                    {isMatched ? 'Terpasang' : 'Pasangkan ke sini'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {matchFeedback && (
          <div
            className={`mt-5 flex items-start gap-2.5 rounded-lg border p-3.5 text-sm ${
              matchFeedback.ok
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-amber-200 bg-amber-50 text-amber-900'
            }`}
          >
            {matchFeedback.ok ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            )}
            <span>{matchFeedback.msg}</span>
          </div>
        )}
      </div>
    </section>
  );
};
