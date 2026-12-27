import { useEffect, useState } from 'react';
import { Award, X, ZoomIn } from 'lucide-react';
import Reveal from '@/components/Reveal';
import {
  TESTIMONIALS_ENABLED,
  testimonials,
  type TestimonialItem,
} from '@/config/testimonialsConfig';

export default function TestimonialsSection() {
  const [activeItem, setActiveItem] = useState<TestimonialItem | null>(null);

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeItem]);

  // Tetap tersembunyi sampai flag diaktifkan dan foto testimoni terisi
  if (!TESTIMONIALS_ENABLED || testimonials.length === 0) {
    return null;
  }

  return (
    <section
      id="testimoni"
      className="py-20 sm:py-24 bg-white scroll-mt-16 border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold tracking-wide">
            <Award className="w-3.5 h-3.5 shrink-0" />
            Cerita &amp; Hasil Belajar Siswa
          </span>
          <h2 className="mt-3.5 text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
            Testimoni Alumni DiN Japanese
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg leading-relaxed">
            Pengalaman nyata dan bukti kelulusan siswa yang telah belajar
            bersama Sensei di kelas persiapan JLPT.
          </p>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <Reveal key={item.id} delay={i * 70} className="flex">
              <article className="card-interactive w-full rounded-3xl bg-white border border-slate-200/90 shadow-md shadow-slate-900/5 overflow-hidden flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveItem(item)}
                  aria-label={`Perbesar testimoni dari ${item.studentName}`}
                  className="group relative block w-full aspect-[4/3] bg-slate-100 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-600"
                >
                  <img
                    src={item.imagePath}
                    alt={`Testimoni ${item.studentName} — ${item.resultBadge}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-950/90 text-white text-xs font-bold shadow-sm">
                    <Award className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    {item.resultBadge}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-blue-950 shadow-md opacity-90 group-hover:opacity-100 transition-opacity"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </button>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    “{item.quote}”
                  </p>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="font-bold text-blue-950 text-sm">
                      {item.studentName}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                      {item.programTag}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Zoom Ringan */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Detail testimoni ${activeItem.studentName}`}
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-[70] bg-blue-950/85 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full rounded-3xl bg-white overflow-hidden shadow-2xl border border-white/15"
          >
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Tutup tampilan penuh"
              className="btn-press absolute top-3 right-3 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-950/85 hover:bg-red-600 text-white shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-slate-900 max-h-[72vh] overflow-auto flex items-center justify-center">
              <img
                src={activeItem.imagePath}
                alt={`Testimoni ${activeItem.studentName}`}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-extrabold text-blue-950 text-base">
                    {activeItem.studentName}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold">
                    {activeItem.resultBadge}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600">{activeItem.quote}</p>
              </div>
              <span className="text-xs font-semibold text-slate-500 shrink-0">
                {activeItem.programTag}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
