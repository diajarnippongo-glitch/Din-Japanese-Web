import { LayoutDashboard, CalendarClock, UserCheck } from 'lucide-react';
import Reveal from '@/components/Reveal';

const benefits = [
  {
    icon: LayoutDashboard,
    scopeLabel: 'Tersedia di Semua Akun LMS',
    highlighted: false,
    title: 'Perkembangan Belajar Lebih Terpantau',
    desc: 'Aktivitas dan progres belajarmu tercatat di dashboard. Jadi, kamu bisa melihat perkembangan belajar dan mengetahui bagian mana yang masih perlu ditingkatkan.',
    detail:
      'Mencatat hari belajar aktif, daftar kosakata yang masih sering salah, tingkat akurasi latihan drill, dan riwayat skor kuis evaluasi.',
  },
  {
    icon: CalendarClock,
    scopeLabel: 'Tersedia di Semua Akun LMS',
    highlighted: false,
    title: 'Kosakata Diulang di Waktu yang Tepat',
    desc: 'Sistem pengulangan terjadwal membantumu mengulang kosakata yang sudah dipelajari agar tidak cepat terlupakan.',
    detail:
      'Menggunakan jadwal review Spaced Repetition (SRS) bertahap dari 1 hingga 21 hari sesuai tingkat penguasaanmu pada tiap kata.',
  },
  {
    icon: UserCheck,
    scopeLabel: 'Khusus Paket Pendampingan',
    highlighted: true,
    title: 'Belajar dengan Pendampingan Sensei',
    desc: 'Kalau kamu membutuhkan arahan langsung selama belajar, tersedia paket pendampingan bersama Sensei. Pengguna paket Mandiri juga bisa mengajukan upgrade melalui menu Paket & Upgrade di LMS.',
    detail:
      'Sudah termasuk di Kelas Intensif N4 & N3. Akun Mandiri (N5 Gratis atau App Only N4/N3) tidak otomatis termasuk pendampingan sampai mengajukan upgrade.',
  },
];

export default function Benefits() {
  return (
    <section id="benefit" className="py-16 sm:py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
            Manfaat Belajar yang Kamu Rasakan
          </h2>
          <p className="mt-3.5 text-slate-600 text-base sm:text-lg leading-relaxed">
            Fitur belajar di DinJP LMS dirancang supaya latihanmu tetap terarah
            setiap hari, ditambah opsi pendampingan Sensei sesuai paket yang
            kamu pilih.
          </p>
        </Reveal>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {benefits.map((b, i) => (
            <Reveal
              key={b.title}
              delay={i * 70}
              className={`flex ${i === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`.trim()}
            >
              <div
                className={`card-interactive group w-full rounded-2xl bg-slate-50/70 p-6 sm:p-7 flex flex-col justify-between hover:bg-white hover:shadow-lg ${
                  b.highlighted
                    ? 'border border-red-200/90 hover:border-red-500/40'
                    : 'border border-slate-200/90 hover:border-blue-900/25'
                }`}
              >
                <div>
                  <span
                    className={`inline-flex items-center self-start mb-4 px-3 py-1 rounded-full text-xs font-bold border ${
                      b.highlighted
                        ? 'bg-red-50 text-red-700 border-red-200/90'
                        : 'bg-white text-blue-950 border-slate-200'
                    }`}
                  >
                    {b.scopeLabel}
                  </span>

                  <div className="flex items-start gap-4">
                    <div
                      className={`shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-colors duration-200 ${
                        b.highlighted
                          ? 'bg-red-600 group-hover:bg-blue-950'
                          : 'bg-blue-950 group-hover:bg-red-600'
                      }`}
                    >
                      <b.icon className="w-5 h-5 text-white" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-blue-950 text-lg mb-1.5 leading-snug">
                        {b.title}
                      </h3>
                      <p className="text-slate-700 text-sm sm:text-[15px] leading-relaxed">
                        {b.desc}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3.5 border-t border-slate-200/80">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {b.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
