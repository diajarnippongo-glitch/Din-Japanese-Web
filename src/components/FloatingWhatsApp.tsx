import { MessageCircle } from 'lucide-react';

const WHATSAPP_LINK = 'https://wa.me/6281234567890?text=Halo%20Bagas%20Sensei,%20saya%20tertarik%20untuk%20mendaftar%20kelas%20persiapan%20JLPT%20di%20DiN%20Japanese.%20Boleh%20minta%20info%20lebih%20lanjut?';

export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat via WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20" />
      <span className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-green-500 hover:bg-green-600 shadow-xl shadow-green-600/30 transition-all hover:scale-110 active:scale-95 animate-bounce">
        <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 text-white fill-white/10" />
      </span>
    </a>
  );
}
