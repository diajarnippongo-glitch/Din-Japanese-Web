import { Check, ArrowRight, Calendar, Star } from 'lucide-react';
import Reveal from '@/components/Reveal';

const packages = [
  {
    level: 'JLPT N4',
    title: 'Kelas Persiapan JLPT N4',
    highlight: false,
    tiers: [
      { type: 'Weekdays', price: '500.000', note: 'Senin–Jumat' },
      { type: 'Weekend', price: '650.000', note: 'Sabtu–Minggu' },
    ],
    features: [
      '8x live class per bulan',
      'Bedah kasus soal JLPT N4',
      'PR & tugas rutin',
      'Akses Web App (Senilai Rp 400rb)',
      'Flash Card Anki (Senilai Rp 400rb)',
      'Grup konsultasi 24/7',
    ],
  },
  {
    level: 'JLPT N3',
    title: 'Kelas Persiapan JLPT N3',
    highlight: true,
    tiers: [
      { type: 'Weekdays', price: '650.000', note: 'Senin–Jumat' },
      { type: 'Weekend', price: '800.000', note: 'Sabtu–Minggu' },
    ],
    features: [
      '8x live class per bulan',
      'Bedah kasus soal JLPT N3',
      'PR & tugas rutin',
      'Akses Web App (Senilai Rp 400rb)',
      'Flash Card Anki (Senilai Rp 400rb)',
      'Grup konsultasi 24/7',
      'Garansi belajar sampai lulus',
    ],
  },
];

export default function Pricing() {
  const scrollToCta = () => {
    const el = document.getElementById('cta');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="harga" className="py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="text-red-600 font-semibold text-sm uppercase tracking-wider">
            Harga
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-blue-950">
            Pilihan Kelas Persiapan JLPT
          </h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Pilih kelas sesuai level target JLPT-mu. Tersedia pilihan jadwal
            weekdays dan weekend dengan opsi cicilan pembayaran.
          </p>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-2 gap-8 items-stretch">
          {packages.map((pkg, i) => (
            <Reveal key={pkg.level} delay={i * 150}>
              <div
                className={`relative h-full rounded-3xl border p-8 flex flex-col transition-all duration-300 ${
                  pkg.highlight
                    ? 'border-red-200 bg-gradient-to-b from-red-50 to-white shadow-2xl shadow-red-600/10 lg:-translate-y-2'
                    : 'border-gray-100 bg-white shadow-sm hover:shadow-xl'
                }`}
              >
                {pkg.highlight && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-red-600 text-white text-xs font-semibold shadow-lg shadow-red-600/30">
                    <Star className="w-3.5 h-3.5 fill-white" />
                    Paling Populer
                  </span>
                )}

                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-900 text-white font-bold">
                    {pkg.level}
                  </span>
                  <h3 className="text-xl font-bold text-blue-950">{pkg.title}</h3>
                </div>

                {/* Tiers */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {pkg.tiers.map((tier) => (
                    <div
                      key={tier.type}
                      className="rounded-2xl border border-gray-100 bg-gray-50 p-4 text-center"
                    >
                      <div className="flex items-center justify-center gap-1.5 text-blue-900 text-sm font-medium">
                        <Calendar className="w-4 h-4" />
                        {tier.type}
                      </div>
                      <div className="mt-2 flex items-baseline justify-center gap-1">
                        <span className="text-gray-500 text-sm">Rp</span>
                        <span className="text-2xl font-extrabold text-blue-950">
                          {tier.price}
                        </span>
                      </div>
                      <div className="text-xs text-gray-400 mt-0.5">
                        /bulan · {tier.note}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Features */}
                <ul className="mt-6 space-y-3 flex-1">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span
                        className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                          pkg.highlight ? 'bg-red-600' : 'bg-blue-900'
                        }`}
                      >
                        <Check className="w-3 h-3 text-white" />
                      </span>
                      <span className="text-gray-700 text-sm">{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={scrollToCta}
                  className={`mt-8 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold transition-all hover:scale-[1.02] active:scale-95 ${
                    pkg.highlight
                      ? 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/30'
                      : 'bg-blue-900 hover:bg-blue-800 text-white shadow-lg shadow-blue-900/20'
                  }`}
                >
                  Pilih Kelas
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-8 text-center text-sm text-gray-500">
            Tersedia opsi cicilan pembayaran untuk semua kelas. Hubungi sensei
            untuk info lengkap.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
