import { Video, BookOpen, Target, FileCheck2 } from 'lucide-react';
import Reveal from '@/components/Reveal';
import LmsShowcaseCarousel from '@/components/LmsShowcaseCarousel';

const points = [
  {
    icon: Video,
    title: 'Live Class via Google Meet',
    desc: '8x pertemuan per bulan (2x seminggu). Kita belajar interaktif, jadi kamu bisa langsung tanya bagian yang belum jelas.',
  },
  {
    icon: Target,
    title: 'Bedah Pola Soal JLPT',
    desc: 'Kita kupas soal-soal JLPT tahun sebelumnya supaya kamu terbiasa mengenali pola pertanyaan dan pengecohnya.',
  },
  {
    icon: FileCheck2,
    title: 'PR & Evaluasi Terjadwal',
    desc: 'Setiap pertemuan ada latihan dan tugas terarah untuk mengecek apakah materi minggu itu sudah benar-benar kamu pahami.',
  },
  {
    icon: BookOpen,
    title: 'Fokus Materi Sering Diujikan',
    desc: 'Waktu 3 bulan dipakai efisien untuk mematangkan kanji, kosakata, bunpou, dokkai, dan choukai yang paling sering keluar.',
  },
];

export default function LearningSystem() {
  return (
    <section id="sistem" className="py-16 sm:py-24 bg-slate-50 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
            Cara Kita Belajar di Kelas &amp; LMS
          </h2>
          <p className="mt-3.5 text-slate-600 text-base sm:text-lg leading-relaxed">
            Aku memadukan sesi live dua kali seminggu dengan latihan harian di
            Web App DinJP LMS supaya materi yang sudah kita bahas tidak cepat
            lupa.
          </p>
        </Reveal>

        {/* Interactive Web App DinJP LMS Showcase Carousel */}
        <Reveal delay={80} className="mt-10 sm:mt-12">
          <LmsShowcaseCarousel />
        </Reveal>

        <div className="mt-10 sm:mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 75} className="flex">
              <div className="card-interactive group w-full rounded-2xl bg-white border border-slate-200/90 p-6 hover:border-blue-900/25 hover:shadow-lg">
                <div className="flex items-center gap-3.5 mb-3.5">
                  <div className="shrink-0 w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center group-hover:bg-red-600 transition-colors duration-200">
                    <p.icon
                      aria-hidden="true"
                      className="w-5 h-5 text-red-600 group-hover:text-white transition-colors duration-200"
                    />
                  </div>
                  <h3 className="font-bold text-blue-950 text-base sm:text-lg leading-snug">
                    {p.title}
                  </h3>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <div className="mt-10 sm:mt-12 rounded-2xl bg-blue-950 p-6 sm:p-9 text-center">
            <p className="text-blue-100 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
              <span className="text-white font-bold">
                Setiap sesi live berdurasi minimal 2 jam
              </span>{' '}
              selama program 3 bulan, jadi kita punya waktu cukup untuk bahas
              materi, latihan membaca soal, dan diskusi langsung sampai paham.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
