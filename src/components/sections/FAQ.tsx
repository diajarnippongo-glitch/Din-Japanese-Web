import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Reveal from '@/components/Reveal';

const faqs = [
  {
    q: 'Berapa lama durasi program belajarnya?',
    a: 'Program persiapan berjalan intensif selama 3 bulan menjelang jadwal ujian JLPT (8x pertemuan per bulan atau 2x seminggu), dengan durasi minimal 2 jam setiap sesi.',
  },
  {
    q: 'Kapan jadwal kelas Weekdays dan Weekend?',
    a: 'Kelas hari kerja (Weekdays) dimulai pukul 18.00 WIB atau 20.00 waktu Jepang (JST) hingga selesai. Untuk kelas akhir pekan (Weekend), tersedia pilihan jam belajar yang lebih fleksibel.',
  },
  {
    q: 'Berapa maksimal siswa dalam satu kelas?',
    a: 'Maksimal 10 siswa per kelas. Aku membatasi kuota supaya diskusi tetap interaktif, semua peserta kebagian latihan, dan progres tiap siswa bisa aku pantau.',
  },
  {
    q: 'Bagaimana aturan akses Web App DinJP LMS?',
    a: 'Materi JLPT N5 di DinJP LMS terbuka gratis untuk semua akun. Saat kamu terdaftar di kelas intensif JLPT N4 atau N3, akunmu otomatis mendapat akses penuh modul LMS sesuai level kelas yang kamu ikuti (ditambah materi dasar N5).',
  },
  {
    q: 'Apa syarat untuk mendapatkan garansi belajar sampai lulus?',
    a: 'Untuk program intensif JLPT N4 dan N3, kamu bisa mengulang kelas di batch berikutnya tanpa biaya kelas tambahan apabila belum lulus ujian, dengan syarat kehadiran minimal 90% selama program berlangsung.',
  },
  {
    q: 'Apakah ada sertifikat dari tempat kursus?',
    a: 'Aku tidak mengeluarkan sertifikat internal karena yang diakui secara resmi oleh kampus maupun perusahaan Jepang adalah sertifikat ujian resmi. Fokus kelas ini murni menyiapkan kamu menghadapi ujian resmi JLPT.',
  },
];

const WHATSAPP_LINK =
  'https://wa.me/6281312380029?text=Halo%20Sensei%2C%20saya%20ingin%20bertanya%20tentang%20kelas%20JLPT%20di%20DiN%20Japanese.';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-24 bg-slate-50 scroll-mt-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
            Pertanyaan yang Sering Ditanyakan
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg leading-relaxed">
            Penjelasan singkat soal jadwal WIB &amp; JST, kuota kelas, akses
            DinJP LMS, serta ketentuan garansi mengulang kelas.
          </p>
        </Reveal>

        <div className="mt-10 sm:mt-12 space-y-3.5">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            const headId = `faq-head-${i}`;
            const panelId = `faq-panel-${i}`;

            return (
              <Reveal key={item.q} delay={i * 55}>
                <div
                  className={`t-acc rounded-2xl bg-white border transition-colors duration-200 ${
                    isOpen
                      ? 'border-blue-900/25 shadow-md shadow-slate-900/5'
                      : 'border-slate-200/90 hover:border-slate-300'
                  }`}
                  data-open={isOpen ? 'true' : 'false'}
                >
                  <button
                    id={headId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="t-acc-head w-full min-h-[56px] flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                  >
                    <span className="font-bold text-blue-950 text-base sm:text-[1.0625rem] leading-snug">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`t-acc-chevron shrink-0 w-8 h-8 rounded-full items-center justify-center ${
                        isOpen
                          ? 'bg-red-600 text-white'
                          : 'bg-slate-100 text-blue-950'
                      }`}
                    >
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        className="w-4 h-4"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 6.5L8 10.5L12 6.5" />
                      </svg>
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headId}
                    className="t-acc-panel"
                  >
                    <div className="t-acc-panel-inner">
                      <p className="px-5 sm:px-6 pb-5 text-slate-600 text-sm sm:text-base leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <div className="mt-10 text-center">
            <p className="text-slate-700 font-medium">
              Masih ragu menentukan level N4 atau N3 yang cocok buatmu?
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press mt-4 min-h-[48px] inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-green-700 hover:bg-green-800 text-white font-semibold shadow-md shadow-slate-900/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:ring-offset-2"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Tanya Aku via WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
