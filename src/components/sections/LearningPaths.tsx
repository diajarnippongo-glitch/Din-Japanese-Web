import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/Reveal';

const LMS_APP_URL = 'https://dinjp-lms.netlify.app/';

export default function LearningPaths() {
  return (
    <section
      id="jalur-belajar"
      className="py-16 sm:py-24 bg-white border-t border-slate-200/80 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
            Pilih Cara Belajar yang Paling Cocok Buatmu
          </h2>
          <p className="mt-3.5 text-slate-600 text-base sm:text-lg leading-relaxed">
            Sesuaikan jalur belajar dengan level dan ritme belajarmu sekarang,
            dari mulai gratis di N5 sampai kelas pendampingan intensif.
          </p>
        </Reveal>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {/* Kartu 1: Mulai dari N5 */}
          <Reveal delay={0} className="flex">
            <article className="card-interactive w-full rounded-2xl bg-slate-50/70 border border-slate-200/90 hover:bg-white hover:border-blue-900/25 hover:shadow-lg p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center self-start mb-4 px-3 py-1 rounded-full text-xs font-bold border bg-emerald-50 text-emerald-800 border-emerald-200">
                  Mulai dari N5
                </span>
                <h3 className="font-bold text-blue-950 text-xl leading-snug">
                  Belum Pernah Belajar Bahasa Jepang?
                </h3>
                <p className="mt-3 text-slate-700 text-sm sm:text-[15px] leading-relaxed">
                  Mulai dari materi N5 gratis di DinJP LMS. Kamu bisa belajar
                  mandiri dulu atau memilih kelas N5 bersama Sensei kalau ingin
                  ada yang membimbing dari awal.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-col gap-2.5">
                <a
                  href={LMS_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-950 hover:bg-blue-900 text-white font-bold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-950 focus-visible:ring-offset-2"
                >
                  <span>Mulai N5 Gratis</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="#harga"
                  className="btn-press min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-blue-950 border border-slate-300 font-bold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-950 focus-visible:ring-offset-2"
                >
                  <span>Lihat Kelas N5 + Sensei</span>
                </a>
              </div>
            </article>
          </Reveal>

          {/* Kartu 2: App Only N4 / N3 */}
          <Reveal delay={70} className="flex">
            <article className="card-interactive w-full rounded-2xl bg-slate-50/70 border border-slate-200/90 hover:bg-white hover:border-blue-900/25 hover:shadow-lg p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center self-start mb-4 px-3 py-1 rounded-full text-xs font-bold border bg-slate-100 text-blue-950 border-slate-200">
                  App Only N4 / N3
                </span>
                <h3 className="font-bold text-blue-950 text-xl leading-snug">
                  Ingin Fokus ke N4 atau N3?
                </h3>
                <p className="mt-3 text-slate-700 text-sm sm:text-[15px] leading-relaxed">
                  Sudah punya dasar dan ingin belajar dengan ritme sendiri?
                  Pilih paket App Only sesuai levelmu. Kamu bisa menggunakan
                  fitur belajar dan latihan di DinJP LMS tanpa mengikuti kelas
                  live.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200/80">
                <a
                  href="#harga-mandiri"
                  className="btn-press min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-950 hover:bg-blue-900 text-white font-bold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-950 focus-visible:ring-offset-2"
                >
                  <span>Lihat Paket App Only</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          </Reveal>

          {/* Kartu 3: Pendampingan Sensei */}
          <Reveal delay={140} className="flex md:col-span-2 lg:col-span-1">
            <article className="card-interactive w-full rounded-2xl bg-slate-50/70 border border-red-200/90 hover:bg-white hover:border-red-500/40 hover:shadow-lg p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center self-start mb-4 px-3 py-1 rounded-full text-xs font-bold border bg-red-50 text-red-700 border-red-200">
                  Pendampingan Sensei
                </span>
                <h3 className="font-bold text-blue-950 text-xl leading-snug">
                  Lebih Nyaman Belajar dengan Pendampingan?
                </h3>
                <p className="mt-3 text-slate-700 text-sm sm:text-[15px] leading-relaxed">
                  Belajar dengan arahan langsung dalam kelas kecil, maksimal 10
                  siswa. Ada jadwal belajar, pendampingan, dan pemantauan
                  perkembangan selama program.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200/80">
                <a
                  href="#harga-pendampingan"
                  className="btn-press min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
                >
                  <span>Lihat Kelas Bersama Sensei</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
