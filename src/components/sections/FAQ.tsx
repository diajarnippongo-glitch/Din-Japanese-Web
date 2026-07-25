import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import Reveal from '@/components/Reveal';

const faqs = [
  {
    q: 'Berapa lama waktu belajar per pertemuan?',
    a: 'Minimal 2 jam, dirancang khusus untuk memaksimalkan fokus belajar.',
  },
  {
    q: 'Apakah ada sertifikat?',
    a: 'Sertifikat internal jika dikeluarkan pun tidak akan diakui secara luas. Oleh karena itu, di sini kita murni belajar untuk persiapan ujian JLPT yang mana sertifikasinya sudah diakui di seluruh dunia.',
  },
  {
    q: 'Apakah ada garansi lulus?',
    a: 'Ya, ada. Bukan garansi lulus di percobaan pertama, tapi garansi belajar bersama dan dibimbing terus sampai Anda lulus JLPT (Syarat dan ketentuan berlaku).',
  },
];

const WHATSAPP_LINK = 'https://wa.me/6281234567890?text=Halo%20Bagas%20Sensei,%20saya%20tertarik%20untuk%20mendaftar%20kelas%20persiapan%20JLPT%20di%20DiN%20Japanese.%20Boleh%20minta%20info%20lebih%20lanjut?';

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-gray-50 scroll-mt-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center">
          <span className="text-red-600 font-semibold text-sm uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-blue-950">
            Pertanyaan yang Sering Diajukan
          </h2>
        </Reveal>

        <div className="mt-12 space-y-4">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 100}>
                <div className="rounded-2xl bg-white border border-gray-100 shadow-sm overflow-hidden">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-semibold text-blue-950">{item.q}</span>
                    <span
                      className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        isOpen
                          ? 'bg-red-600 text-white rotate-180'
                          : 'bg-gray-100 text-blue-900'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-gray-600 leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={300}>
          <div className="mt-10 text-center">
            <p className="text-gray-700">Ada pertanyaan lain?</p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-600 hover:bg-green-500 text-white font-semibold transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-green-600/20"
            >
              <MessageCircle className="w-5 h-5" />
              Hubungi Sensei di sini
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
