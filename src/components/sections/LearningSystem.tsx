import { Video, BookOpen, Target, FileCheck2 } from 'lucide-react';
import Reveal from '@/components/Reveal';

const points = [
  {
    icon: Video,
    title: 'Live Class via Google Meet',
    desc: '8x pertemuan per bulan / 2x seminggu, langsung bersama sensei secara interaktif.',
  },
  {
    icon: FileCheck2,
    title: 'PR & Tugas Rutin',
    desc: 'Dilengkapi dengan PR dan tugas rutin untuk mengukur pemahaman setiap pertemuan.',
  },
  {
    icon: Target,
    title: 'Bedah Kasus Soal JLPT',
    desc: 'Fokus utama pada bedah kasus soal ujian JLPT sebelumnya, mengupas pola ujian, tips & trik jitu mengerjakan soal.',
  },
  {
    icon: BookOpen,
    title: 'Materi Paling Sering Keluar',
    desc: 'Berfokus pada materi yang paling sering keluar di ujian JLPT sesungguhnya agar belajar lebih efisien.',
  },
];

export default function LearningSystem() {
  return (
    <section id="sistem" className="py-24 bg-gray-50 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="text-red-600 font-semibold text-sm uppercase tracking-wider">
            Sistem Belajar
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-blue-950">
            Sistem Belajar Kami
          </h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Metode belajar yang terstruktur, fokus, dan terbukti membantu siswa
            menguasai bahasa Jepang dan lulus ujian JLPT.
          </p>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <div className="group h-full rounded-2xl bg-white border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center mb-5 group-hover:bg-red-600 transition-colors">
                  <p.icon className="w-6 h-6 text-red-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-blue-950 text-lg mb-2">
                  {p.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-12 rounded-2xl bg-blue-900 p-8 sm:p-10 text-center">
            <p className="text-blue-100 text-lg leading-relaxed max-w-3xl mx-auto">
              <span className="text-white font-semibold">
                Setiap pertemuan minimal 2 jam
              </span>{' '}
              — dirancang khusus untuk memaksimalkan fokus belajar dan pemahaman
              mendalam.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
