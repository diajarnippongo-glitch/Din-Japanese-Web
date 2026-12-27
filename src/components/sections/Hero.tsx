import { ArrowRight, ArrowUpRight, PlayCircle } from 'lucide-react';

const LMS_APP_URL = 'https://dinjp-lms.netlify.app/';

const heroHighlights = [
  { k: 'Pertemuan', v: '8x / bulan (2x seminggu, min. 2 jam)' },
  { k: 'Jadwal Weekdays', v: '18.00 WIB (20.00 JST)' },
  { k: 'Jadwal Weekend', v: 'Pilihan jam fleksibel' },
  { k: 'Kuota Kelas', v: 'Maksimal 10 siswa / kelas' },
  { k: 'Latihan Mandiri', v: 'DinJP LMS (SRS, Drill & CBT) sesuai level' },
];

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative pt-[6.5rem] pb-16 sm:pt-32 sm:pb-16 lg:min-h-[100svh] lg:flex lg:items-center lg:pt-32 lg:pb-20 overflow-hidden bg-blue-950"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
        {/* Primary copy & CTA: rendered directly above the fold without opacity-0 delay */}
        <div className="lg:col-span-7">
          <h1 className="text-[2rem] leading-[1.16] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12] font-extrabold text-white tracking-tight">
            Belajar Bahasa Jepang Lebih Terarah,{' '}
            <span className="text-red-400">Siapkan JLPT N4 &amp; N3</span>{' '}
            Bareng Aku
          </h1>

          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-blue-100 max-w-xl leading-relaxed">
            Di kelas live maksimal 10 siswa, aku mendampingi kamu membedah pola
            soal JLPT sekaligus memahami cara pakainya sehari-hari. Di luar jam
            kelas, kamu tetap punya Web App DinJP LMS untuk mengulang kosakata,
            drill kalimat, dan simulasi CBT.
          </p>

          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => scrollTo('harga')}
              className="btn-press min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-base shadow-lg shadow-black/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
            >
              <span>Lihat Kelas &amp; Jadwal</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </button>
            <a
              href={LMS_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-blue-950 hover:bg-blue-50 font-bold text-base shadow-lg shadow-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
            >
              <span>Coba Gratis Materi N5 di LMS</span>
              <ArrowUpRight
                className="w-5 h-5 text-red-600 shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-blue-100">
            <span>
              Akun gratis langsung membuka materi lengkap JLPT N5 tanpa kartu
              kredit.
            </span>
            <button
              type="button"
              onClick={() => scrollTo('sistem')}
              className="min-h-[36px] inline-flex items-center gap-1.5 font-semibold text-white hover:text-red-300 underline underline-offset-4 decoration-white/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
            >
              <PlayCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Lihat preview LMS</span>
            </button>
          </div>

          {/* High-contrast Hero statistics on navy */}
          <dl className="mt-8 sm:mt-10 grid grid-cols-3 gap-2.5 sm:gap-3.5 max-w-xl">
            <div className="rounded-2xl bg-blue-900/80 border border-white/20 px-3 py-3 sm:px-4 sm:py-3.5">
              <dd className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums leading-tight">
                200<span className="text-red-300">+</span>
              </dd>
              <dt className="mt-1 text-[11px] sm:text-xs font-semibold text-blue-50 leading-snug">
                Siswa Pernah Aku Bimbing
              </dt>
            </div>

            <div className="rounded-2xl bg-blue-900/80 border border-white/20 px-3 py-3 sm:px-4 sm:py-3.5">
              <dd className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums leading-tight">
                80<span className="text-red-300">%</span>
              </dd>
              <dt className="mt-1 text-[11px] sm:text-xs font-semibold text-blue-50 leading-snug">
                Kelulusan Gabungan JLPT &amp; JFT
              </dt>
            </div>

            <div className="rounded-2xl bg-blue-900/80 border border-white/20 px-3 py-3 sm:px-4 sm:py-3.5">
              <dd className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums leading-tight">
                ≤10
              </dd>
              <dt className="mt-1 text-[11px] sm:text-xs font-semibold text-blue-50 leading-snug">
                Kuota Siswa per Kelas
              </dt>
            </div>
          </dl>
        </div>

        {/* Desktop summary panel */}
        <div className="hidden lg:block lg:col-span-5">
          <div className="rounded-3xl border border-white/20 bg-blue-900/60 p-7 shadow-2xl shadow-black/30">
            <div className="flex items-center gap-3.5 pb-5 border-b border-white/15">
              <div className="px-3.5 py-2 rounded-xl bg-red-600 flex items-center justify-center shrink-0">
                <span className="text-white font-extrabold text-sm tracking-wide whitespace-nowrap">
                  N4 · N3
                </span>
              </div>
              <div>
                <div className="text-white font-bold text-base">
                  Kelas Persiapan Live Online
                </div>
                <div className="text-blue-100 text-sm">
                  Program 3 Bulan via Google Meet · Bagas Sensei
                </div>
              </div>
            </div>

            <div className="mt-4 divide-y divide-white/10">
              {heroHighlights.map((row) => (
                <div
                  key={row.k}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <span className="text-blue-100 text-sm">{row.k}</span>
                  <span className="text-white font-semibold text-sm text-right">
                    {row.v}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-4 pt-4 border-t border-white/15 text-center text-blue-50 text-xs sm:text-sm font-medium leading-relaxed">
              Termasuk garansi mengulang kelas gratis untuk program N4 &amp; N3
              (syarat kehadiran minimal 90%)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
