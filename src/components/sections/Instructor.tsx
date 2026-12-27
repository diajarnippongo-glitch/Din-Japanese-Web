import {
  Award,
  BadgeCheck,
  Briefcase,
  Building2,
  Instagram,
  Quote,
} from 'lucide-react';
import Reveal from '@/components/Reveal';

const INSTRUCTOR_PHOTO = '/images/sensei_ithang.png';
const INSTAGRAM_LINK = 'https://www.instagram.com/ithangbagas/';
const TIKTOK_LINK = 'https://www.tiktok.com/@ithangbagass';
const INSTAGRAM_HANDLE = '@ithangbagas';
const TIKTOK_HANDLE = '@ithangbagass';

const credentials = [
  {
    icon: BadgeCheck,
    title: 'JLPT N2 Certified',
    desc: 'Standar ujian & bahasa Jepang kerja',
  },
  {
    icon: Briefcase,
    title: '3 Tahun di Jepang',
    desc: 'Tinggal & bekerja langsung di Jepang',
  },
  {
    icon: Building2,
    title: '3+ Tahun Mengajar',
    desc: 'Pengajar di lembaga pelatihan bahasa Jepang',
  },
  {
    icon: Award,
    title: '80% Lulus JLPT & JFT',
    desc: 'Kelulusan gabungan siswa JLPT dan JFT',
  },
];

const teachingPoints = [
  {
    num: '1',
    title: 'Paham cara pakainya, bukan sekadar hafal untuk ujian',
    desc: 'Belajar kosakata, kanji, dan pola kalimat bukan cuma soal memilih jawaban di kertas ujian. Aku ingin kamu juga tahu kapan dan bagaimana memakainya di percakapan sehari-hari maupun lingkungan kerja Jepang.',
  },
  {
    num: '2',
    title: 'Kelas kecil maksimal 10 siswa, didampingi dari awal sampai akhir',
    desc: 'Dengan kuota maksimal 10 siswa, proses belajar jauh lebih terarah dan perkembanganmu mudah aku pantau. Kamu juga belajar bareng aku langsung dari pertemuan pertama sampai program selesai.',
  },
  {
    num: '3',
    title: 'Latihan tetap jalan di luar jam kelas lewat DinJP LMS',
    desc: 'Lewat DinJP LMS, kamu bisa mengulang kosakata dengan flashcard SRS, mengerjakan drill kalimat, dan simulasi ujian berbasis komputer (CBT) kapan saja tanpa harus menunggu jadwal kelas berikutnya.',
  },
];

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.2 0 .4.02.59.06V9.32a6.33 6.33 0 0 0-.59-.03 6.34 6.34 0 1 0 6.34 6.34V8.66a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.01-.09z" />
    </svg>
  );
}

export default function Instructor() {
  return (
    <section id="instruktur" className="py-16 sm:py-24 bg-slate-50 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
            Kenalan Sama Bagas Sensei
          </h2>
          <p className="mt-2.5 text-slate-600 text-sm sm:text-base font-semibold">
            Founder &amp; Pengajar Utama DiN Japanese · Pemegang Sertifikat JLPT N2
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-10 max-w-6xl mx-auto rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-900/5 overflow-hidden grid lg:grid-cols-12 items-stretch">
            {/* Left Column: Portrait, 4 Credentials, Quote & Social Links (balanced height, zero dead space) */}
            <div className="lg:col-span-5 bg-blue-950 p-6 sm:p-7 lg:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-5">
                {/* Framed Portrait Photo */}
                <div className="relative mx-auto max-w-[270px] sm:max-w-[300px] lg:max-w-[320px] aspect-square rounded-2xl overflow-hidden bg-slate-100 ring-2 ring-white/20 shadow-xl shadow-black/30">
                  <img
                    src={INSTRUCTOR_PHOTO}
                    alt="Ithang Bagaskara (Bagas Sensei), Instruktur DiN Japanese"
                    width={640}
                    height={640}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-blue-950/90 via-blue-950/30 to-transparent"
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold shadow-md">
                      <BadgeCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      JLPT N2 Certified
                    </span>
                  </div>
                </div>

                {/* 4 Credential Tiles moved to Left Column to balance desktop column height */}
                <div className="grid grid-cols-2 gap-2.5">
                  {credentials.map((cred) => (
                    <div
                      key={cred.title}
                      className="rounded-xl bg-blue-900/75 border border-white/15 p-3 flex flex-col gap-1.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="shrink-0 w-7 h-7 rounded-lg bg-red-600/25 border border-red-400/30 text-red-300 flex items-center justify-center">
                          <cred.icon className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                        <div className="font-bold text-white text-xs sm:text-[13px] leading-snug">
                          {cred.title}
                        </div>
                      </div>
                      <p className="text-[11px] sm:text-xs text-blue-100 leading-snug">
                        {cred.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Personal Quote */}
                <blockquote className="rounded-2xl bg-blue-900/55 border border-white/15 p-4 text-white">
                  <Quote
                    aria-hidden="true"
                    className="w-4 h-4 text-red-400 mb-1.5"
                  />
                  <p className="text-sm leading-relaxed text-blue-50 italic">
                    “Buatku, belajar bahasa Jepang bukan tentang siapa yang
                    paling cepat menghafal. Yang lebih penting adalah kamu
                    benar-benar paham, ingat apa yang sudah dipelajari, dan bisa
                    menggunakannya saat dibutuhkan.”
                  </p>
                </blockquote>
              </div>

              {/* Social Links */}
              <div className="pt-4 border-t border-white/15 space-y-2.5">
                <span className="block text-xs font-semibold text-blue-100">
                  Ikuti konten belajar harian aku:
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={INSTAGRAM_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
                    className="btn-press min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-blue-950 hover:bg-red-50 text-xs sm:text-sm font-bold shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                  >
                    <Instagram className="w-4 h-4 text-red-600 shrink-0" aria-hidden="true" />
                    <span>{INSTAGRAM_HANDLE}</span>
                  </a>
                  <a
                    href={TIKTOK_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`TikTok ${TIKTOK_HANDLE}`}
                    className="btn-press min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs sm:text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <TikTokIcon className="w-4 h-4 shrink-0" />
                    <span>{TIKTOK_HANDLE}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Personal Story, Level References & How We Learn */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-4 text-slate-700 text-sm sm:text-[15px] leading-relaxed">
                <p className="font-bold text-blue-950 text-base sm:text-lg leading-snug">
                  Pernah nggak, sudah belajar bahasa Jepang berkali-kali dan
                  hafal banyak kosakata, tapi pas diajak ngobrol malah bingung
                  mau ngomong apa? Atau baru belajar satu bab, beberapa hari
                  kemudian sudah lupa lagi?
                </p>

                <p>
                  Tenang, kamu nggak sendirian. Hal seperti itu sering banget
                  aku temui di kelas. Kenalin, aku{' '}
                  <strong className="text-blue-950">Bagas Sensei</strong>. Aku
                  pernah tinggal dan bekerja langsung di Jepang selama 3 tahun,
                  lalu melanjutkannya dengan mengajar lebih dari 3 tahun di
                  lembaga pendidikan dan pelatihan bahasa Jepang di Indonesia.
                </p>

                <p>
                  Dalam mengajar, aku menyesuaikan rujukan materi dengan level
                  yang sedang kamu kejar:
                </p>

                <div className="grid sm:grid-cols-2 gap-3 pt-0.5">
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/90 p-4">
                    <div className="text-xs font-extrabold uppercase tracking-wide text-red-700">
                      Pondasi Dasar · JLPT N5
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      Memakai <em className="font-semibold text-blue-950">Minna no Nihongo</em> dan{' '}
                      <em className="font-semibold text-blue-950">Irodori</em>{' '}
                      untuk membangun dasar kosakata, pola kalimat, dan
                      percakapan praktis sehari-hari.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 border border-slate-200/90 p-4">
                    <div className="text-xs font-extrabold uppercase tracking-wide text-blue-950">
                      Pendalaman Ujian · JLPT N4 &amp; N3
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      Memakai <em className="font-semibold text-blue-950">Shinkanzen Master</em> dan{' '}
                      <em className="font-semibold text-blue-950">Nihongo no Mori</em>{' '}
                      untuk mempertajam bacaan, tata bahasa, dan pembiasaan pola
                      soal JLPT.
                    </p>
                  </div>
                </div>

                <p>
                  Semua materi buku tersebut selalu aku lengkapi dengan contoh
                  pemakaian nyata waktu tinggal dan bekerja di Jepang. Aku juga
                  membangun <strong className="text-blue-950">DinJP LMS</strong>{' '}
                  supaya proses belajarmu tetap jalan meski sesi kelas hari itu
                  sudah selesai.
                </p>
              </div>

              {/* Cara Belajar Bersama Bagas Sensei */}
              <div className="pt-5 border-t border-slate-200/80 space-y-3.5">
                <h3 className="text-base sm:text-lg font-extrabold text-blue-950 tracking-tight">
                  Cara Belajar Bareng Aku di Kelas
                </h3>
                <ol className="space-y-3.5">
                  {teachingPoints.map((item) => (
                    <li key={item.num} className="flex items-start gap-3">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-red-600 text-white text-xs font-extrabold flex items-center justify-center mt-0.5 shadow-sm">
                        {item.num}
                      </span>
                      <div className="space-y-0.5">
                        <div className="font-bold text-blue-950 text-sm sm:text-[15px] leading-snug">
                          {item.title}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
