import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { getActivePromo } from '@/config/promoConfig';

const links = [
  { id: 'sistem', label: 'Sistem Belajar' },
  { id: 'benefit', label: 'Fasilitas' },
  { id: 'jalur-belajar', label: 'Jalur Belajar' },
  { id: 'instruktur', label: 'Instruktur' },
  { id: 'harga', label: 'Kelas & Harga' },
  { id: 'faq', label: 'FAQ' },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const [showPromoBar, setShowPromoBar] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const activePromo = useMemo(() => getActivePromo(), []);

  useEffect(() => {
    const syncScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
    return () => window.removeEventListener('scroll', syncScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleNav = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const promoVisible = showPromoBar && !scrolled;

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50">
        {showPromoBar && (
          <div
            className={`bg-red-700 text-white overflow-hidden transition-all duration-200 ${
              promoVisible
                ? 'max-h-14 opacity-100 border-b border-red-800/80'
                : 'max-h-0 opacity-0 border-b-0 pointer-events-none'
            }`}
          >
            <div className="max-w-7xl mx-auto px-3 sm:px-6 min-h-[38px] py-1 flex items-center justify-between gap-2 text-xs sm:text-sm">
              <div className="flex items-center gap-2 min-w-0 flex-1 sm:justify-start">
                <span className="font-bold truncate">
                  {activePromo.badgeLabel}
                </span>
                <span className="hidden md:inline text-red-100 truncate">
                  · {activePromo.endDateLabel}
                </span>
                <button
                  type="button"
                  onClick={() => handleNav('harga')}
                  className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-red-700 hover:bg-red-50 font-bold text-[11px] sm:text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Lihat Promo</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => setShowPromoBar(false)}
                aria-label="Tutup banner promo"
                className="shrink-0 -mr-1 inline-flex items-center justify-center w-9 h-9 rounded-md text-red-100 hover:text-white hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        <header
          className={`backdrop-blur-md transition-colors duration-200 ${
            scrolled
              ? 'bg-white/95 border-b border-slate-200/90 shadow-md shadow-slate-900/[0.06]'
              : 'bg-blue-950/95 border-b border-white/10'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
            <button
              type="button"
              onClick={() => handleNav('hero')}
              className={`flex items-center gap-2.5 rounded-lg py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                scrolled ? 'text-blue-950' : 'text-white'
              }`}
            >
              <span
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full aspect-square overflow-hidden bg-[#01001f] shrink-0 inline-flex items-center justify-center transition-shadow ${
                  scrolled
                    ? 'ring-1 ring-blue-950/20 shadow-sm'
                    : 'ring-2 ring-white/30 shadow-sm shadow-black/30'
                }`}
              >
                <img
                  src="/images/logo2.jpg"
                  alt="Logo DiN Japanese"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover scale-[1.24]"
                />
              </span>
              <span className="font-extrabold text-base sm:text-lg tracking-tight">
                DiN{' '}
                <span className={scrolled ? 'text-red-700' : 'text-red-400'}>
                  Japanese
                </span>
              </span>
            </button>

            {/* Desktop nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Navigasi utama"
            >
              {links.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => handleNav(l.id)}
                  className={`px-3.5 py-2 min-h-[40px] text-sm font-semibold rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                    scrolled
                      ? 'text-slate-700 hover:text-blue-950 hover:bg-slate-100'
                      : 'text-blue-100 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {l.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNav('harga')}
                className={`btn-press ml-2 px-5 py-2 min-h-[40px] text-sm font-bold text-white rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 ${
                  scrolled
                    ? 'bg-red-600 hover:bg-red-700 shadow-sm focus-visible:ring-offset-white'
                    : 'bg-red-600 hover:bg-red-500 shadow-md shadow-black/25 focus-visible:ring-offset-blue-950'
                }`}
              >
                Pilih Kelas
              </button>
            </nav>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                scrolled
                  ? 'text-blue-950 hover:bg-slate-100'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label="Buka menu navigasi"
              aria-expanded={open}
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </header>
      </div>

      {/* Mobile drawer */}
      <div
        aria-hidden={!open}
        className={`mobile-drawer-root fixed inset-0 z-[60] md:hidden ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-blue-950/70 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
        <aside
          className={`mobile-drawer-panel absolute right-0 top-0 h-full w-72 max-w-[82vw] bg-blue-950 border-l border-white/10 shadow-2xl flex flex-col ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="h-14 sm:h-16 flex items-center justify-between px-4 border-b border-white/10">
            <div className="flex items-center gap-2.5 text-white">
              <span className="w-8 h-8 rounded-full aspect-square overflow-hidden bg-[#01001f] ring-1 ring-white/30 shrink-0 inline-flex items-center justify-center">
                <img
                  src="/images/logo2.jpg"
                  alt=""
                  width={32}
                  height={32}
                  className="w-full h-full object-cover scale-[1.24]"
                />
              </span>
              <span className="font-bold text-white text-base">
                DiN <span className="text-red-400">Japanese</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center w-11 h-11 text-white hover:bg-white/10 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Tutup menu navigasi"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
          <nav
            className="flex-1 flex flex-col p-4 gap-1 overflow-y-auto"
            aria-label="Menu mobile"
          >
            {links.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => handleNav(l.id)}
                className="px-4 py-3 min-h-[44px] text-left text-blue-100 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-150 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {l.label}
              </button>
            ))}
          </nav>
          <div className="p-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => handleNav('harga')}
              className="btn-press w-full px-5 py-3.5 min-h-[48px] text-center font-bold text-white bg-red-600 hover:bg-red-500 rounded-xl shadow-lg shadow-black/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              Lihat Pilihan Belajar
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
