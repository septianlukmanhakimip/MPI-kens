/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  HelpCircle,
  Home,
  LayoutGrid,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { HelpModal } from './components/HelpModal';
import { PAGES } from './data/geometryData';
import { useSpeechNarration } from './hooks/useSpeechNarration';
import { CompletePage, ReferencesPage, ReflectionPage } from './pages/ClosingPages';
import { CoverPage, GuidePage, MenuPage, ObjectivePage } from './pages/IntroPages';
import { PemantikPage } from './pages/PemantikPage';
import { CiriPerbandinganSegiEmpatPage, MengenalSegiEmpatPage } from './pages/QuadrilateralPages';
import { QuizH11Page, QuizH12Page, QuizH13Page } from './pages/QuizPages';
import { SummaryPage } from './pages/SummaryPage';
import { MembandingkanSegitigaPage, MengenalSegitigaPage } from './pages/TrianglePages';
import type { PageId, QuizResults, ReflectionData } from './types/mpi';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('H01');
  const [visitedPages, setVisitedPages] = useState<Set<PageId>>(() => new Set(['H01']));
  const [helpOpen, setHelpOpen] = useState(false);

  const [quizResults, setQuizResults] = useState<QuizResults>({
    H11: null,
    H12: null,
    H13: null,
  });

  const [reflection, setReflection] = useState<ReflectionData>(() => {
    try {
      const saved = localStorage.getItem('mpi_bangun_datar_reflection');
      if (saved) return JSON.parse(saved) as ReflectionData;
    } catch {
      // ignore storage errors
    }
    return {
      studentName: '',
      easiestShape: '',
      confusingShape: '',
      squareVsRectNote: '',
    };
  });

  const { isSupported, isSpeaking, autoNarrate, setAutoNarrate, speak, stop } =
    useSpeechNarration();

  const pageMeta = PAGES[currentPage];
  const progressPct = Math.round((pageMeta.number / 16) * 100);

  useEffect(() => {
    try {
      localStorage.setItem('mpi_bangun_datar_reflection', JSON.stringify(reflection));
    } catch {
      // ignore storage errors
    }
  }, [reflection]);

  const navigateTo = (target: PageId) => {
    stop();
    setCurrentPage(target);
    setVisitedPages((prev) => new Set(prev).add(target));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (autoNarrate) {
      speak(PAGES[target].narrationText);
    }
  };

  const handleRecordQuiz = (key: keyof QuizResults, isCorrect: boolean) => {
    setQuizResults((prev) => ({ ...prev, [key]: isCorrect }));
  };

  const toggleNarration = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak(pageMeta.narrationText);
    }
  };

  const renderPageContent = () => {
    switch (currentPage) {
      case 'H01':
        return <CoverPage onNavigate={navigateTo} onNarrate={speak} />;
      case 'H02':
        return <MenuPage onNavigate={navigateTo} visitedPages={visitedPages} />;
      case 'H03':
        return <GuidePage onNavigate={navigateTo} onNarrate={speak} />;
      case 'H04':
        return <ObjectivePage onNavigate={navigateTo} />;
      case 'H05':
        return <PemantikPage />;
      case 'H06':
        return <MengenalSegitigaPage />;
      case 'H07':
        return <MembandingkanSegitigaPage />;
      case 'H08':
        return <MengenalSegiEmpatPage />;
      case 'H09':
        return <CiriPerbandinganSegiEmpatPage />;
      case 'H10':
        return <SummaryPage onNavigate={navigateTo} />;
      case 'H11':
        return (
          <QuizH11Page
            quizResults={quizResults}
            onRecordResult={handleRecordQuiz}
            onNavigate={navigateTo}
          />
        );
      case 'H12':
        return (
          <QuizH12Page
            quizResults={quizResults}
            onRecordResult={handleRecordQuiz}
            onNavigate={navigateTo}
          />
        );
      case 'H13':
        return (
          <QuizH13Page
            quizResults={quizResults}
            onRecordResult={handleRecordQuiz}
            onNavigate={navigateTo}
          />
        );
      case 'H14':
        return (
          <ReflectionPage
            reflection={reflection}
            onChangeReflection={setReflection}
            quizResults={quizResults}
          />
        );
      case 'H15':
        return <ReferencesPage />;
      case 'H16':
        return <CompletePage onNavigate={navigateTo} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Three-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={() => navigateTo('H01')}
            className="text-left text-lg font-extrabold tracking-tight text-slate-900 hover:text-blue-700 whitespace-nowrap shrink-0"
          >
            Jelajah Bangun Datar
          </button>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => navigateTo('H01')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 ${
                currentPage === 'H01' ? 'font-semibold text-blue-700' : ''
              }`}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => navigateTo('H02')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 ${
                currentPage === 'H02' ? 'font-semibold text-blue-700' : ''
              }`}
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => navigateTo('H06')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 ${
                ['H05', 'H06', 'H07', 'H08', 'H09', 'H10'].includes(currentPage)
                  ? 'font-semibold text-blue-700'
                  : ''
              }`}
            >
              Materi
            </button>
            <button
              type="button"
              onClick={() => navigateTo('H11')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 ${
                ['H11', 'H12', 'H13'].includes(currentPage)
                  ? 'font-semibold text-blue-700'
                  : ''
              }`}
            >
              Kuis
            </button>
            <button
              type="button"
              onClick={() => navigateTo('H14')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 ${
                ['H14', 'H15', 'H16'].includes(currentPage)
                  ? 'font-semibold text-blue-700'
                  : ''
              }`}
            >
              Refleksi
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <HelpCircle className="h-4 w-4 text-blue-600" />
              <span>Bantuan</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {/* Workspace Progress & Audio Narration Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
              {pageMeta.id} ({pageMeta.number}/16)
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="text-xs font-medium text-slate-600">
              {pageMeta.section} — {pageMeta.title}
            </span>
            <div
              className="hidden sm:block h-2 w-28 overflow-hidden rounded-full bg-slate-100"
              aria-label={`Kemajuan ${progressPct}%`}
            >
              <div
                className="h-full bg-blue-600 transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isSupported && (
              <>
                <button
                  type="button"
                  onClick={toggleNarration}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isSpeaking
                      ? 'border-blue-600 bg-blue-50 text-blue-800'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5" />
                      <span>Hentikan Narasi</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5 text-blue-600" />
                      <span>Dengarkan Narasi</span>
                    </>
                  )}
                </button>

                <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={autoNarrate}
                    onChange={(e) => {
                      const next = e.target.checked;
                      setAutoNarrate(next);
                      if (!next) stop();
                    }}
                    className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600"
                  />
                  <span>Narasi Otomatis</span>
                </label>
              </>
            )}
          </div>
        </div>

        {/* Active Page Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPageContent()}
          </motion.div>
        </AnimatePresence>

        {/* Consistent Bottom Page Navigation */}
        <nav
          aria-label="Navigasi antarhalaman"
          className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigateTo('H01')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Home className="h-4 w-4" />
              <span>Beranda</span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('H02')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <LayoutGrid className="h-4 w-4" />
              <span>Menu</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {pageMeta.prev && (
              <button
                type="button"
                onClick={() => navigateTo(pageMeta.prev!)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Kembali ({pageMeta.prev})</span>
              </button>
            )}

            {pageMeta.next && (
              <button
                type="button"
                onClick={() => navigateTo(pageMeta.next!)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                <span>Lanjut ({pageMeta.next})</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </nav>
      </main>

      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />
    </div>
  );
}
