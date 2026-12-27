import { ArrowRight, MessageCircle } from 'lucide-react';
import Reveal from '@/components/Reveal';

const WHATSAPP_LINK =
  'https://wa.me/6281312380029?text=Halo%20Sensei%2C%20saya%20ingin%20konsultasi%20level%20dan%20jadwal%20kelas%20JLPT%20di%20DiN%20Japanese.';

const navLinks = [
  { id: 'sistem', label: 'Sistem Belajar' },
  { id: 'benefit', label: 'Fasilitas' },
  { id: 'instruktur', label: 'Instruktur' },
  { id: 'harga', label: 'Kelas & Harga' },
  { id: 'faq', label: 'FAQ' },
];

export default function CtaFooter() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* CTA Banner */}
      <section
        id="cta"
        className="py-16 sm:py-24 bg-blue-950 border-t border-slate-200/20 scroll-mt-16"
      >
        <Reveal className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
            Siap Mulai Persiapan JLPT Bareng Aku?
          </h2>
          <p className="mt-4 sm:mt-5 text-blue-100 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Pilih kelas N4 atau N3 sesuai target ujianmu. Kalau masih ragu
            menentukan level atau jadwal yang pas, kamu bisa ngobrol dulu lewat
            WhatsApp sebelum mendaftar.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('harga')}
              className="btn-press w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-base font-bold shadow-xl shadow-black/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
            >
              <span>Lihat Pilihan Kelas &amp; Harga</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </button>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-base font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Konsultasi Level via WA</span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* Footer: generous bottom & right clearance so Floating WhatsApp never overlaps CTAs or text */}
      <footer className="bg-blue-950 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-24 sm:pt-12 sm:pb-20">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2.5 text-white">
                <span className="w-10 h-10 rounded-full aspect-square overflow-hidden bg-[#01001f] ring-2 ring-white/30 shrink-0 inline-flex items-center justify-center">
                  <img
                    src="/images/logo2.jpg"
                    alt="Logo DiN Japanese"
                    width={40}
                    height={40}
                    loading="lazy"
                    className="w-full h-full object-cover scale-[1.24]"
                  />
                </span>
                <span className="font-extrabold text-lg tracking-tight">
                  DiN <span className="text-red-400">Japanese</span>
                </span>
              </div>
              <p className="mt-4 text-blue-100 text-sm leading-relaxed max-w-xs">
                Kelas persiapan live JLPT N4 &amp; N3 bersama Bagas Sensei,
                dilengkapi latihan harian mandiri di Web App DinJP LMS.
              </p>
            </div>

            <div>
              <h3 className="text-white font-semibold text-base mb-3">
                Navigasi
              </h3>
              <ul className="space-y-1 text-sm">
                {navLinks.map((l) => (
                  <li key={l.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(l.id)}
                      className="py-1.5 min-h-[36px] inline-flex items-center text-blue-100 hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:underline"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pr-14 sm:pr-0">
              <h3 className="text-white font-semibold text-base mb-3">
                Jadwal &amp; Kuota Kelas
              </h3>
              <p className="text-blue-100 text-sm mb-4 leading-relaxed">
                Maksimal 10 siswa per kelas. Tersedia jadwal Weekdays 18.00 WIB
                (20.00 JST) dan kelas Weekend dengan jam fleksibel.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('harga')}
                className="btn-press min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-bold shadow-md shadow-black/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
              >
                <span>Cek Jadwal &amp; Biaya</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 text-left text-blue-200 text-xs sm:text-sm pr-16">
            © {new Date().getFullYear()} DiN Japanese. Semua hak cipta
            dilindungi.
          </div>
        </div>
      </footer>
    </>
  );
}
