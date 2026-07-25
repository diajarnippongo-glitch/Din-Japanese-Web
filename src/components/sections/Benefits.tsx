import {
  MessagesSquare,
  Globe,
  Layers,
  Archive,
  CreditCard,
} from 'lucide-react';
import Reveal from '@/components/Reveal';

const benefits = [
  {
    icon: MessagesSquare,
    title: 'Grup Diskusi & Konsultasi 24/7',
    desc: 'Grup khusus untuk diskusi & konsultasi kapan saja bersama sensei dan teman belajar.',
  },
  {
    icon: Globe,
    title: 'Akses Web App Progres Belajar',
    desc: 'Pantau progres belajar, review materi, dan latihan soal kapan saja. Senilai Rp 400.000.',
    badge: 'Senilai Rp 400.000',
  },
  {
    icon: Layers,
    title: 'Flash Card Metode Anki',
    desc: 'Flash card siap pakai dengan metode Anki untuk menghafal kos kata & kanji lebih cepat. Senilai Rp 400.000.',
    badge: 'Senilai Rp 400.000',
  },
  {
    icon: Archive,
    title: 'Akses Penuh Materi & Rekaman',
    desc: 'Akses penuh ke seluruh materi dan rekaman kelas untuk dipelajari kembali kapan pun.',
  },
  {
    icon: CreditCard,
    title: 'Fleksibilitas Cicilan',
    desc: 'Pembayaran kelas bisa dicicil, membuat belajar bahasa Jepang lebih terjangkau.',
  },
];

export default function Benefits() {
  return (
    <section id="benefit" className="py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="text-red-600 font-semibold text-sm uppercase tracking-wider">
            Benefit
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-blue-950">
            Keuntungan Belajar di DiN Japanese
          </h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Bukan hanya kelas biasa — kamu mendapatkan ekosistem belajar
            lengkap untuk memaksimalkan peluang lulus JLPT.
          </p>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 100}>
              <div className="group h-full rounded-2xl bg-gradient-to-b from-white to-gray-50 border border-gray-100 p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                {b.badge && (
                  <span className="inline-flex items-center mb-4 px-2.5 py-1 rounded-full bg-red-50 text-red-600 text-xs font-semibold border border-red-100">
                    {b.badge}
                  </span>
                )}
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-blue-900 flex items-center justify-center group-hover:bg-red-600 transition-colors">
                    <b.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-950 text-lg mb-2 leading-tight">
                      {b.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}

          {/* Filler highlight card */}
          <Reveal delay={benefits.length * 100}>
            <div className="h-full rounded-2xl bg-red-600 p-7 flex flex-col justify-center items-center text-center shadow-lg shadow-red-600/20">
              <p className="text-white font-bold text-2xl leading-tight">
                Total Bonus
                <br /> Senilai Rp 800.000+
              </p>
              <p className="mt-3 text-red-100 text-sm">
                Web App + Flash Card Anki sudah termasuk dalam kelas kamu.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
