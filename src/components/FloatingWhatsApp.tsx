import { MessageCircle } from 'lucide-react';

const WHATSAPP_LINK =
  'https://wa.me/6281312380029?text=Halo%20Sensei%2C%20saya%20ingin%20bertanya%20tentang%20kelas%20JLPT%20di%20DiN%20Japanese.';

export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat Bagas Sensei via WhatsApp"
      className="floating-wa fixed bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 z-40 group rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
    >
      <span className="floating-wa-btn relative flex items-center justify-center rounded-full bg-green-700 text-white ring-2 ring-white shadow-lg shadow-slate-900/25">
        <MessageCircle
          aria-hidden="true"
          className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white/15"
        />
      </span>
    </a>
  );
}
