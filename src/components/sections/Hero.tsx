import { ArrowRight, PlayCircle, Sparkles } from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-blue-950"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-red-600/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-72 h-72 bg-red-500/10 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-12 items-center w-full">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-blue-100 text-sm font-medium">
              <Sparkles className="w-4 h-4 text-red-400" />
              Persiapan JLPT yang fokus & terbukti
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
              Kuasai Bahasa Jepang,
              <br />
              <span className="text-red-500">Taklukkan JLPT</span> Bersama DiN
              Japanese
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-6 text-lg text-blue-100/90 max-w-xl leading-relaxed">
              Belajar langsung dengan instruktur bersertifikasi N2. Bedah kasus
              soal JLPT, pola ujian, dan tips jitu — dirancang agar kamu lulus
              lebih cepat.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo('cta')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold shadow-lg shadow-red-600/30 transition-all hover:scale-[1.02] active:scale-95"
              >
                Daftar Sekarang
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollTo('sistem')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold border border-white/15 transition-all hover:scale-[1.02] active:scale-95"
              >
                <PlayCircle className="w-5 h-5" />
                Lihat Sistem Belajar
              </button>
            </div>
          </Reveal>
          <Reveal delay={480}>
            <div className="mt-12 flex flex-wrap items-center gap-8 text-white">
              <div>
                <div className="text-3xl font-extrabold text-red-500">200+</div>
                <div className="text-sm text-blue-200">Siswa Dibimbing</div>
              </div>
              <div className="w-px h-10 bg-white/15" />
              <div>
                <div className="text-3xl font-extrabold text-red-500">80%</div>
                <div className="text-sm text-blue-200">Kelulusan N5–N3</div>
              </div>
              <div className="w-px h-10 bg-white/15" />
              <div>
                <div className="text-3xl font-extrabold text-red-500">4+</div>
                <div className="text-sm text-blue-200">Tahun Pengalaman</div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Visual panel */}
        <Reveal delay={300} className="hidden lg:block">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-red-600/30 to-blue-500/20 rounded-3xl blur-2xl" />
            <div className="relative rounded-3xl border border-white/15 bg-white/5 backdrop-blur-sm p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-red-600 flex items-center justify-center">
                  <span className="text-white font-bold text-lg"> JLPT</span>
                </div>
                <div>
                  <div className="text-white font-semibold">Kelas Live Online</div>
                  <div className="text-blue-200 text-sm">via Google Meet</div>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { k: 'Pertemuan', v: '8x / bulan (2x minggu)' },
                  { k: 'Durasi', v: 'Min. 2 jam / sesi' },
                  { k: 'Fokus', v: 'Bedah kasus soal JLPT' },
                  { k: 'Dukungan', v: 'PR, tugas & grup konsultasi 24/7' },
                ].map((row) => (
                  <div
                    key={row.k}
                    className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-4 py-3"
                  >
                    <span className="text-blue-200 text-sm">{row.k}</span>
                    <span className="text-white font-medium text-sm">
                      {row.v}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-xl bg-red-600/20 border border-red-500/30 px-4 py-3 text-center">
                <span className="text-red-200 text-sm font-medium">
                  Garansi belajar sampai lulus JLPT
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
