import {
  BadgeCheck,
  Award,
  Users,
  TrendingUp,
  Instagram,
} from 'lucide-react';
import Reveal from '@/components/Reveal';

const instrukturBase64 = '';
const INSTAGRAM_LINK = 'https://instagram.com/YOUR_IG';
const TIKTOK_LINK = 'https://tiktok.com/@YOUR_TIKTOK';
const INSTAGRAM_HANDLE = '@YOUR_IG';
const TIKTOK_HANDLE = '@YOUR_TIKTOK';

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.2 0 .4.02.59.06V9.32a6.33 6.33 0 0 0-.59-.03 6.34 6.34 0 1 0 6.34 6.34V8.66a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.01-.09z" />
    </svg>
  );
}

export default function Instructor() {
  return (
    <section id="instruktur" className="py-24 bg-gray-50 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="text-red-600 font-semibold text-sm uppercase tracking-wider">
            Instruktur
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-blue-950">
            Kenali Instrukturmu
          </h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Belajar langsung dari sensei berpengalaman yang telah membimbing
            ratusan siswa menuju kelulusan JLPT.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-14 max-w-5xl mx-auto rounded-3xl bg-white border border-gray-100 shadow-xl overflow-hidden grid md:grid-cols-5">
            {/* Photo / avatar side */}
            <div className="md:col-span-2 relative bg-gradient-to-br from-blue-900 to-blue-800 p-8 sm:p-10 flex flex-col items-center justify-center text-center">
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 20% 20%, white 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />
              {instrukturBase64 ? (
                <img
                  src={instrukturBase64}
                  alt="Ithang Bagaskara"
                  className="relative w-40 h-40 rounded-full object-cover shadow-2xl ring-4 ring-white/20"
                />
              ) : (
                <div className="relative w-40 h-40 rounded-full bg-red-600 flex items-center justify-center text-white text-5xl font-extrabold shadow-2xl ring-4 ring-white/20">
                  IB
                </div>
              )}
              <h3 className="relative mt-6 text-2xl font-bold text-white">
                Ithang Bagaskara
              </h3>
              <p className="relative text-blue-200 text-sm mt-1">
                Sensei & Lead Instructor
              </p>
              <div className="relative mt-5 flex flex-wrap gap-2 justify-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white text-xs font-medium">
                  <BadgeCheck className="w-3.5 h-3.5 text-red-400" />
                  Bersertifikasi N2
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white text-xs font-medium">
                  <Award className="w-3.5 h-3.5 text-red-400" />
                  Mantan Jisshusei 2016–2019
                </span>
              </div>
            </div>

            {/* Content side */}
            <div className="md:col-span-3 p-8 sm:p-10">
              <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                Berpengalaman mengajar{' '}
                <span className="font-semibold text-blue-900">4 tahun</span> di
                LPK SO ternama. Telah sukses membimbing lebih dari{' '}
                <span className="font-semibold text-red-600">200 siswa</span>{' '}
                dalam belajar bahasa Jepang dengan tingkat kelulusan menakjubkan
                sebesar{' '}
                <span className="font-semibold text-red-600">80%</span> (untuk
                level N5–N3).
              </p>

              {/* Social media */}
              <div className="mt-6 flex flex-col gap-3">
                <span className="text-sm text-gray-500">Ikuti:</span>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={INSTAGRAM_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="inline-flex items-center gap-2 group"
                  >
                    <span className="w-10 h-10 rounded-full bg-pink-50 group-hover:bg-pink-500 flex items-center justify-center transition-all hover:scale-110 active:scale-95">
                      <Instagram className="w-5 h-5 text-pink-500 group-hover:text-white" />
                    </span>
                    <span className="text-sm font-medium text-gray-700 group-hover:text-pink-600 transition-colors">
                      {INSTAGRAM_HANDLE}
                    </span>
                  </a>
                  <a
                    href={TIKTOK_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="inline-flex items-center gap-2 group"
                  >
                    <span className="w-10 h-10 rounded-full bg-gray-100 group-hover:bg-gray-900 flex items-center justify-center transition-all hover:scale-110 active:scale-95">
                      <TikTokIcon className="w-5 h-5 text-gray-700 group-hover:text-white" />
                    </span>
                    <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
                      {TIKTOK_HANDLE}
                    </span>
                  </a>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { icon: Award, label: 'Sertifikasi', value: 'N2' },
                  { icon: Users, label: 'Siswa Dibimbing', value: '200+' },
                  { icon: TrendingUp, label: 'Tingkat Lulus', value: '80%' },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl bg-gray-50 border border-gray-100 p-4 text-center"
                  >
                    <s.icon className="w-6 h-6 text-red-600 mx-auto" />
                    <div className="mt-2 text-2xl font-extrabold text-blue-950">
                      {s.value}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
