import { GraduationCap, ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';

const FORM_LINK = 'https://docs.google.com/forms/d/e/1FAIpQLSfBaRIhGolWNRwygl-VoxgIjg2KrINx_fyayNIL9vr5fytOaw/viewform?usp=sharing&ouid=102251950921707623458';

export default function CtaFooter() {
  return (
    <>
      {/* CTA */}
      <section
        id="cta"
        className="relative py-24 bg-blue-950 overflow-hidden scroll-mt-16"
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 left-1/4 w-80 h-80 bg-red-600/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />
        </div>
        <Reveal className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            Siap menaklukkan JLPT
            <br />
            bersama kami?
          </h2>
          <p className="mt-5 text-blue-200 text-lg max-w-2xl mx-auto">
            Mulai perjalananmu bersama DiN Japanese. Daftar sekarang dan
            dapatkan akses lengkap kelas, web app, dan flash card Anki.
          </p>
          <a
            href={FORM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-red-600 hover:bg-red-500 text-white text-lg font-bold shadow-2xl shadow-red-600/40 transition-all hover:scale-[1.03] active:scale-95"
          >
            Daftar Sekarang
            <ArrowRight className="w-6 h-6" />
          </a>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 text-white">
                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-red-600">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <span className="font-bold text-lg">
                  DiN <span className="text-red-500">Japanese</span>
                </span>
              </div>
              <p className="mt-4 text-blue-200 text-sm leading-relaxed max-w-xs">
                Lembaga persiapan JLPT yang fokus pada bedah kasus soal dan
                bimbingan sampai lulus.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Navigasi</h4>
              <ul className="space-y-2 text-sm">
                {[
                  { id: 'sistem', label: 'Sistem Belajar' },
                  { id: 'benefit', label: 'Benefit' },
                  { id: 'instruktur', label: 'Instruktur' },
                  { id: 'harga', label: 'Harga' },
                  { id: 'faq', label: 'FAQ' },
                ].map((l) => (
                  <li key={l.id}>
                    <button
                      onClick={() => {
                        const el = document.getElementById(l.id);
                        if (el)
                          el.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start',
                          });
                      }}
                      className="text-blue-200 hover:text-white transition-colors"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Mulai Belajar</h4>
              <p className="text-blue-200 text-sm mb-4">
                Daftar sekarang dan bergabung dengan ratusan siswa lainnya.
              </p>
              <a
                href={FORM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors"
              >
                Daftar Sekarang
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-white/10 text-center text-blue-300 text-sm">
            © {new Date().getFullYear()} DiN Japanese. Semua hak cipta dilindungi.
          </div>
        </div>
      </footer>
    </>
  );
}
