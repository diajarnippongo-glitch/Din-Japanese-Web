import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpenCheck,
  Brain,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  LayoutDashboard,
  Laptop,
  Pause,
  Play,
  ShieldAlert,
  Volume2,
  CheckCircle2,
  EyeOff,
} from 'lucide-react';

const LMS_APP_URL = 'https://dinjp-lms.netlify.app/';
const AUTOPLAY_MS = 5000;

interface SlideItem {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  desc: string;
  image: string;
  imageAlt: string;
  icon: typeof LayoutDashboard;
}

const SLIDES: SlideItem[] = [
  {
    id: 'dashboard',
    tabLabel: 'Dashboard',
    badge: 'Fitur 01 · Pantauan Progres',
    title: 'Dashboard Tracking & Target Belajar',
    desc: 'Pantau hari belajar aktif, grafik penguasaan kosakata (New, Learning, Due, Mastered), daftar kata sulit, hingga jadwal kelas terdekat dalam satu layar.',
    image: '/images/lms-showcase/01-dashboard.png',
    imageAlt: 'Tampilan Dashboard Tracking & Target Belajar di DinJP LMS',
    icon: LayoutDashboard,
  },
  {
    id: 'srs',
    tabLabel: 'Flashcard SRS',
    badge: 'Fitur 02 · Metode Anki',
    title: 'Flashcard SRS (Spaced Repetition System)',
    desc: 'Hafalkan kosakata & kanji dengan jadwal ulang otomatis siklus 21 hari, furigana tersembunyi sampai dibuka, dan audio pelafalan bahasa Jepang manual.',
    image: '/images/lms-showcase/02-flashcard-srs.png',
    imageAlt: 'Tampilan Flashcard SRS di DinJP LMS',
    icon: Brain,
  },
  {
    id: 'drill-quiz',
    tabLabel: 'Drill & Kuis',
    badge: 'Fitur 03 · Evaluasi Rutin',
    title: 'Latihan Drill & Kuis Evaluasi',
    desc: 'Latih pola kalimat adaptif (Susun Kalimat & Pilihan Ganda Kontekstual) serta Kuis Evaluasi 20 soal bertimer 10 menit lengkap dengan pembahasan.',
    image: '/images/lms-showcase/03-drill-quiz.png',
    imageAlt: 'Tampilan Latihan Drill & Kuis Evaluasi di DinJP LMS',
    icon: BookOpenCheck,
  },
  {
    id: 'tryout',
    tabLabel: 'Try Out CBT',
    badge: 'Fitur 04 · Simulasi Resmi',
    title: 'Try Out CBT Bergaya JLPT',
    desc: 'Simulasi ujian resmi Moji・Goi, Bunpou・Dokkai, hingga Choukai dengan peta nomor 4 warna (ragu-ragu/yakin) dan timer layar ujian nyata.',
    image: '/images/lms-showcase/04-tryout-cbt.png',
    imageAlt: 'Tampilan Try Out CBT Bergaya JLPT di DinJP LMS',
    icon: Laptop,
  },
  {
    id: 'review-vault',
    tabLabel: 'Brankas Review',
    badge: 'Fitur 05 · Anti Mengulang Salah',
    title: 'Brankas Review & Kesalahan',
    desc: 'Setiap soal yang keliru otomatis masuk ke Brankas Soal Salah agar bisa dilatih ulang sampai benar-benar paham dan tuntas.',
    image: '/images/lms-showcase/05-review-vault.png',
    imageAlt: 'Tampilan Brankas Review & Kesalahan di DinJP LMS',
    icon: ShieldAlert,
  },
];

function FallbackMockup({ slideId }: { slideId: string }) {
  if (slideId === 'dashboard') {
    return (
      <div className="h-full w-full bg-slate-50 p-4 sm:p-6 flex flex-col gap-3.5 text-left select-none">
        {/* Hero strip */}
        <div className="rounded-2xl bg-blue-950 text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[10px] sm:text-xs font-bold text-blue-200">
              <span className="px-2 py-0.5 rounded-full bg-white/15 text-white">
                JLPT N5 Gratis
              </span>
              <span>Hari Belajar ke-12</span>
            </div>
            <div className="mt-1.5 text-base sm:text-xl font-extrabold tracking-tight">
              Selamat Datang, Siswa DinJP
            </div>
          </div>
          <span className="px-3 py-1.5 rounded-xl bg-red-600 text-white text-[11px] sm:text-xs font-bold">
            18 Kartu Due
          </span>
        </div>

        {/* 4 SRS Stat mini cards */}
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {[
            { label: 'Due', value: '18', tone: 'bg-red-50 border-red-200 text-red-700' },
            { label: 'Mastered', value: '142', tone: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
            { label: 'Learning', value: '46', tone: 'bg-amber-50 border-amber-200 text-amber-700' },
            { label: 'Baru', value: '94', tone: 'bg-blue-50 border-blue-200 text-blue-700' },
          ].map((stat) => (
            <div key={stat.label} className={`rounded-xl border p-2.5 sm:p-3 ${stat.tone}`}>
              <div className="text-[10px] font-bold uppercase tracking-wide opacity-80">
                {stat.label}
              </div>
              <div className="text-lg sm:text-2xl font-extrabold tabular-nums leading-tight mt-0.5">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Stacked progress bar */}
        <div className="rounded-2xl bg-white border border-slate-200 p-3.5 sm:p-4 space-y-2.5 mt-auto">
          <div className="flex items-center justify-between text-[11px] sm:text-xs font-bold text-slate-700">
            <span>Progres Penguasaan Kosakata</span>
            <span className="text-emerald-700 tabular-nums">47% Mastered</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden flex">
            <div className="w-[47%] bg-emerald-500" />
            <div className="w-[15%] bg-amber-400" />
            <div className="w-[8%] bg-red-500" />
            <div className="w-[30%] bg-slate-300" />
          </div>
          <div className="hidden sm:flex items-center justify-between text-[11px] text-slate-500">
            <span>Target harian: 30 kartu baru/hari</span>
            <span className="font-semibold text-blue-950">On Track</span>
          </div>
        </div>
      </div>
    );
  }

  if (slideId === 'srs') {
    return (
      <div className="h-full w-full bg-slate-50 p-4 sm:p-6 flex flex-col justify-between gap-3 select-none">
        <div className="flex items-center justify-between text-[11px] font-bold text-slate-600">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-blue-950 text-white">
              Standar (JP → ID)
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600">
              <EyeOff className="w-3 h-3" />
              Furigana OFF
            </span>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800">
            <Volume2 className="w-3 h-3 text-red-600" />
            Audio
          </span>
        </div>

        <div className="flex-1 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col items-center justify-center p-4 sm:p-6 text-center">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
            Review Due · Kata Kerja
          </span>
          <div className="mt-1.5 text-3xl sm:text-5xl font-extrabold text-blue-950 tracking-wide">
            準備する
          </div>
          <div className="mt-2 text-xs sm:text-sm font-semibold text-slate-600">
            Arti: Mempersiapkan / Menyiapkan
          </div>
          <div className="hidden sm:block mt-1.5 text-[11px] text-slate-600">
            例：明日の会議の資料を準備してください。
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Ulangi', time: '1 hari', cls: 'bg-rose-50 border-rose-200 text-rose-800' },
            { label: 'Sulit', time: '2 hari', cls: 'bg-amber-50 border-amber-200 text-amber-900' },
            { label: 'Paham', time: '7 → 21 hari', cls: 'bg-emerald-50 border-emerald-200 text-emerald-800' },
          ].map((btn) => (
            <div key={btn.label} className={`rounded-xl border py-2 text-center ${btn.cls}`}>
              <div className="text-[11px] sm:text-xs font-extrabold">{btn.label}</div>
              <div className="text-[10px] font-medium">{btn.time}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slideId === 'drill-quiz') {
    return (
      <div className="h-full w-full bg-slate-50 p-4 sm:p-6 flex flex-col justify-between gap-3 text-left select-none">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-[10px] sm:text-xs font-bold">
              Kuis Evaluasi · Soal 8/20
            </span>
            <span className="hidden sm:inline px-2 py-0.5 rounded bg-slate-200 text-slate-700 text-[10px] font-bold">
              Bunpou
            </span>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-950 text-white text-[11px] font-bold tabular-nums">
            <Clock className="w-3 h-3 text-red-400" />
            07:42
          </span>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-3 flex-1 flex flex-col justify-center">
          <p className="text-sm sm:text-lg font-bold text-blue-950 leading-relaxed">
            風邪を引いたときは、早く寝た{' '}
            <span className="inline-block px-3 border-b-2 border-red-600 text-red-600">
              ほうが
            </span>{' '}
            いいですよ。
          </p>

          <div className="grid grid-cols-2 gap-2">
            {[
              { key: 'A', text: 'ほうが', correct: true },
              { key: 'B', text: 'ように', correct: false },
              { key: 'C', text: 'ために', correct: false },
              { key: 'D', text: 'とおりに', correct: false },
            ].map((opt) => (
              <div
                key={opt.key}
                className={`px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-2 ${
                  opt.correct
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-md text-[10px] flex items-center justify-center font-extrabold ${
                    opt.correct ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-300'
                  }`}
                >
                  {opt.key}
                </span>
                <span>{opt.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-[11px] sm:text-xs text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="truncate">
            Kaisetsu: Pola saran positif memakai V-ta + ほうがいいです。
          </span>
        </div>
      </div>
    );
  }

  if (slideId === 'tryout') {
    return (
      <div className="h-full w-full bg-slate-50 p-4 sm:p-6 grid grid-cols-12 gap-3 text-left select-none">
        <div className="col-span-8 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between bg-blue-950 text-white px-3.5 py-2.5 rounded-xl">
            <span className="text-[11px] sm:text-xs font-bold">
              CBT · Bunpou・Dokkai
            </span>
            <span className="text-[11px] font-bold text-red-300 tabular-nums">
              42:18
            </span>
          </div>

          <div className="flex-1 rounded-2xl bg-white border border-slate-200 p-3.5 sm:p-4 space-y-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
              Mondai 2 · Susun Kalimat (★)
            </div>
            <p className="text-xs sm:text-base font-bold text-blue-950 leading-relaxed">
              大事な約束だから、＿＿ ＿＿ ★ ＿＿ 。
            </p>
            <div className="space-y-1.5 pt-1">
              {['1. 忘れない', '2. メモを', '3. うちに', '4. 書いておきます'].map(
                (item, idx) => (
                  <div
                    key={item}
                    className={`px-3 py-1.5 rounded-lg border text-[11px] sm:text-xs font-semibold ${
                      idx === 1
                        ? 'bg-red-50 border-red-400 text-red-800'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        {/* Peta nomor 4 status warna CBT */}
        <div className="col-span-4 rounded-2xl bg-white border border-slate-200 p-3 flex flex-col justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Peta Soal
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {[
                'ok', 'ok', 'ok', 'ok',
                'ok', 'ragu', 'ok', 'now',
                '', '', 'ok', '',
                'ok', '', '', '',
              ].map((st, idx) => (
                <div
                  key={idx}
                  className={`aspect-square rounded-md text-[10px] font-bold flex items-center justify-center ${
                    st === 'ok'
                      ? 'bg-emerald-500 text-white'
                      : st === 'ragu'
                      ? 'bg-amber-400 text-slate-900'
                      : st === 'now'
                      ? 'bg-blue-950 text-white ring-2 ring-red-500'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {idx + 1}
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-1 text-[9px] sm:text-[10px] font-semibold text-slate-600 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 shrink-0" />
              Dijawab
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-400 shrink-0" />
              Ragu-ragu
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-blue-950 shrink-0" />
              Aktif
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-slate-50 p-4 sm:p-6 flex flex-col justify-between gap-3 text-left select-none">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-blue-950">
          <ShieldAlert className="w-4 h-4 text-red-600" />
          Brankas Soal Salah (3 Aktif)
        </div>
        <span className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-[10px] sm:text-xs font-bold">
          Latih Ulang
        </span>
      </div>

      <div className="space-y-2.5 flex-1 flex flex-col justify-center">
        {[
          {
            cat: 'Partikel',
            count: 'Salah 3x',
            q: '財布の中に100円 ＿＿ 残っていません。',
            ans: 'しか (hanya, pasangan bentuk negatif)',
          },
          {
            cat: 'Kanji',
            count: 'Salah 2x',
            q: '「延期」の正しい読み方はどれですか。',
            ans: 'えんき (penundaan)',
          },
          {
            cat: 'Bunpou',
            count: 'Salah 2x',
            q: '日本の新聞が読める ＿＿ 頑張っています。',
            ans: 'ように (untuk bentuk potensial)',
          },
        ].map((item) => (
          <div
            key={item.q}
            className="rounded-xl bg-white border border-slate-200 p-3 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[10px] font-bold">
                <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">
                  {item.cat}
                </span>
                <span className="text-red-600">{item.count}</span>
              </div>
              <div className="text-xs sm:text-sm font-bold text-blue-950 truncate mt-1">
                {item.q}
              </div>
              <div className="text-[10px] sm:text-xs text-emerald-700 font-semibold truncate">
                Kunci: {item.ans}
              </div>
            </div>
            <CheckCircle2 className="w-4 h-4 text-slate-300 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LmsShowcaseCarousel() {
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const viewRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ startX: number; startTime: number; dx: number } | null>(null);
  const indexRef = useRef(0);
  indexRef.current = index;

  const total = SLIDES.length;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const getStep = useCallback(() => {
    const track = trackRef.current;
    if (!track || !track.children[0]) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return track.children[0].getBoundingClientRect().width + gap;
  }, []);

  const syncTrack = useCallback(
    (targetIndex: number, extraDx = 0) => {
      const track = trackRef.current;
      if (!track) return;
      const offset = -targetIndex * getStep() + extraDx;
      track.style.setProperty('--x', `${offset}px`);
    },
    [getStep]
  );

  const goTo = useCallback(
    (next: number, wrap = false) => {
      const resolved = wrap
        ? ((next % total) + total) % total
        : Math.max(0, Math.min(total - 1, next));
      setIndex(resolved);
      syncTrack(resolved, 0);
    },
    [syncTrack, total]
  );

  useEffect(() => {
    syncTrack(index, 0);
    const onResize = () => syncTrack(indexRef.current, 0);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [index, syncTrack]);

  const isPaused = userPaused || isInteracting;

  // Auto-play every 5s; pause on manual pause, hover, focus, drag, hidden tab, or reduced motion
  useEffect(() => {
    if (isPaused || isDragging || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      goTo(indexRef.current + 1, true);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [goTo, index, isDragging, isPaused, prefersReducedMotion]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragRef.current = { startX: e.clientX, startTime: performance.now(), dx: 0 };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture errors on unsupported devices
    }
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    let dx = e.clientX - drag.startX;
    // Rubber-band past first/last slide (transitions.dev 49-carousel)
    if (
      (indexRef.current === 0 && dx > 0) ||
      (indexRef.current === total - 1 && dx < 0)
    ) {
      dx *= 0.35;
    }
    drag.dx = dx;
    syncTrack(indexRef.current, dx);
  };

  const handlePointerEnd = () => {
    const drag = dragRef.current;
    if (!drag) return;
    const elapsed = Math.max(1, performance.now() - drag.startTime);
    const velocity = drag.dx / elapsed;
    const swipeThreshold =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          '--carousel-swipe'
        )
      ) || 40;

    setIsDragging(false);
    dragRef.current = null;

    if (drag.dx < -swipeThreshold || velocity < -0.5) {
      goTo(indexRef.current + 1);
    } else if (drag.dx > swipeThreshold || velocity > 0.5) {
      goTo(indexRef.current - 1);
    } else {
      goTo(indexRef.current);
    }
  };

  const activeSlide = SLIDES[index];

  return (
    <div
      className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-900/5 overflow-hidden"
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocus={() => setIsInteracting(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsInteracting(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          goTo(index + 1, true);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goTo(index - 1, true);
        }
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Preview fitur Web App DinJP LMS"
    >
      {/* Top feature tabs — 2-column wrapped grid on mobile so zero text gets cut off at 390px */}
      <div className="px-4 sm:px-6 pt-4 sm:pt-5 pb-3.5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
        <div
          className="grid grid-cols-2 gap-1.5 w-full sm:w-auto sm:flex sm:flex-wrap sm:items-center sm:gap-2"
          aria-label="Pilih fitur LMS"
        >
          {SLIDES.map((s, idx) => {
            const Icon = s.icon;
            const active = idx === index;
            const isLastOdd = idx === SLIDES.length - 1 && SLIDES.length % 2 === 1;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-pressed={active}
                className={`btn-press min-h-[44px] sm:min-h-[40px] inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                  isLastOdd ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  active
                    ? 'bg-blue-950 text-white border-blue-950 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:text-blue-950 hover:bg-slate-100'
                }`}
              >
                <Icon
                  aria-hidden="true"
                  className={`w-3.5 h-3.5 shrink-0 ${
                    active ? 'text-red-400' : 'text-slate-600'
                  }`}
                />
                <span>{s.tabLabel}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-pressed={userPaused}
          aria-label={userPaused ? 'Lanjutkan putar otomatis' : 'Jeda putar otomatis'}
          className="hidden sm:inline-flex shrink-0 items-center justify-center w-10 h-10 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:text-blue-950 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
        >
          {userPaused ? (
            <Play className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Pause className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Carousel Viewport & Info Grid */}
      <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Left / Main Browser Showcase Frame */}
        <div className="min-w-0 lg:col-span-7 relative">
          <div className="rounded-2xl border border-slate-200 bg-slate-900 shadow-lg overflow-hidden">
            {/* Minimal browser top chrome */}
            <div className="h-9 px-3.5 bg-blue-950 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/85" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
              </div>
              <span className="text-[11px] font-medium text-blue-200 tracking-wide truncate px-3">
                dinjp-lms.netlify.app
              </span>
              <span className="text-[10px] font-bold text-blue-200/80 tabular-nums">
                {index + 1}/{total}
              </span>
            </div>

            {/* Draggable Track */}
            <div
              ref={viewRef}
              className={`t-carousel-view ${isDragging ? 'is-dragging' : ''}`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
            >
              <div
                ref={trackRef}
                className={`t-carousel-track ${isDragging ? 'is-dragging' : ''}`}
              >
                {SLIDES.map((slide) => (
                  <div
                    key={slide.id}
                    className="t-carousel-slide min-h-[280px] sm:min-h-0 sm:aspect-[16/10] bg-slate-50 relative overflow-hidden"
                    aria-hidden={SLIDES[index].id !== slide.id}
                  >
                    {failedImages[slide.id] ? (
                      <FallbackMockup slideId={slide.id} />
                    ) : (
                      <img
                        src={slide.image}
                        alt={slide.imageAlt}
                        width={1280}
                        height={800}
                        draggable={false}
                        className="w-full h-full object-cover object-top"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [slide.id]: true,
                          }))
                        }
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Autoplay progress strip */}
            <div className="h-1 bg-blue-950/90 overflow-hidden" aria-hidden="true">
              {!isPaused && !isDragging && !prefersReducedMotion && (
                <div
                  key={index}
                  className="t-carousel-progress-bar h-full w-full bg-red-600"
                />
              )}
            </div>
          </div>

          {/* Prev / Next Controls + Dots + Mobile Pause */}
          <div className="mt-3.5 flex items-center justify-between gap-3">
            <div className="t-carousel-dots" role="tablist" aria-label="Pilih slide fitur">
              {SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  className="t-carousel-dot"
                  data-active={idx === index ? '' : undefined}
                  aria-selected={idx === index}
                  aria-label={`Slide ${idx + 1}: ${slide.title}`}
                  onClick={() => goTo(idx)}
                >
                  <span className="t-carousel-dot-bar" aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-pressed={userPaused}
                aria-label={userPaused ? 'Lanjutkan putar otomatis' : 'Jeda putar otomatis'}
                className="sm:hidden btn-press inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
              >
                {userPaused ? (
                  <Play className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => goTo(index - 1, true)}
                aria-label="Slide sebelumnya"
                className="btn-press inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 bg-white text-blue-950 hover:bg-slate-50 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1, true)}
                aria-label="Slide berikutnya"
                className="btn-press inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 bg-white text-blue-950 hover:bg-slate-50 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Slide Description & Prominent Free N5 CTA */}
        <div className="min-w-0 lg:col-span-5 flex flex-col justify-between gap-6">
          <div key={activeSlide.id} className="t-caption-swap space-y-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold tracking-wide">
              {activeSlide.badge}
            </span>

            <h3 className="text-2xl sm:text-[1.7rem] font-extrabold text-blue-950 tracking-tight leading-snug">
              {activeSlide.title}
            </h3>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {activeSlide.desc}
            </p>
          </div>

          <div className="pt-5 border-t border-slate-200/80 space-y-3">
            <a
              href={LMS_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-red-600/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
            >
              <span>Coba Gratis Materi JLPT N5 di LMS</span>
              <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </a>

            <p className="text-xs text-slate-500 leading-relaxed flex items-start gap-1.5">
              <ExternalLink className="w-3.5 h-3.5 text-blue-900 shrink-0 mt-0.5" />
              <span>
                Akun gratis langsung membuka materi lengkap{' '}
                <strong className="text-blue-950">JLPT N5</strong> di Web App
                DinJP LMS tanpa kartu kredit.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
