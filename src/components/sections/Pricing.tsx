import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Check,
  Clock,
  Gift,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import {
  fetchSyncedPromoCampaign,
  getActivePromo,
  resolvePackagePrice,
  type BillingPlanType,
  type PricingLevel,
  type PromoPreset,
} from '@/config/promoConfig';

type PackageItem = {
  level: PricingLevel;
  title: string;
  subtitle: string;
  highlight: boolean;
  lmsLabel: string;
  features: string[];
};

const WHATSAPP_NUMBER = '6281312380029';

const packages: PackageItem[] = [
  {
    level: 'JLPT N4',
    title: 'Kelas Intensif JLPT N4',
    subtitle: 'Penguatan tata bahasa, kanji, bacaan & bedah pola soal ujian N4.',
    highlight: false,
    lmsLabel: 'LMS N4',
    features: [
      '8x live class interaktif per bulan (min. 2 jam/sesi)',
      'Bedah soal ujian JLPT N4 & latihan pola pengecoh',
      'PR terjadwal & evaluasi pemahaman rutin',
      'Sudah termasuk akses penuh Web App DinJP LMS N4 (+ materi N5)',
      'Flashcard SRS metode Anki N4 & simulasi Try Out CBT',
      'Grup diskusi & tanya jawab langsung bareng aku',
    ],
  },
  {
    level: 'JLPT N3',
    title: 'Kelas Intensif JLPT N3',
    subtitle: 'Pendalaman level menengah, strategi dokkai & choukai menuju lulus N3.',
    highlight: true,
    lmsLabel: 'LMS N3',
    features: [
      '8x live class interaktif per bulan (min. 2 jam/sesi)',
      'Bedah soal JLPT N3, strategi dokkai & choukai mendalam',
      'PR terjadwal & evaluasi pemahaman rutin',
      'Sudah termasuk akses penuh Web App DinJP LMS N3 (+ materi N5)',
      'Flashcard SRS metode Anki N3 & simulasi Try Out CBT',
      'Grup diskusi & tanya jawab langsung bareng aku',
    ],
  },
];

function AnimatedPrice({
  formatted,
  numeric,
}: {
  formatted: string;
  numeric: number;
}) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const prevRef = useRef<{ formatted: string; numeric: number }>({
    formatted,
    numeric,
  });

  useLayoutEffect(() => {
    const el = containerRef.current;
    const prev = prevRef.current;
    if (!el || prev.formatted === formatted) return;

    const dir = numeric >= prev.numeric ? '1' : '-1';
    el.style.setProperty('--subtle-dir', dir);
    el.classList.remove('is-animating');
    el.replaceChildren();

    const sameLength = prev.formatted.length === formatted.length;
    [...formatted].forEach((ch, idx) => {
      if (sameLength && prev.formatted[idx] === ch) {
        el.append(ch);
        return;
      }
      const slot = document.createElement('span');
      slot.className = 't-subtle-slot';
      if (sameLength) {
        const oldSpan = document.createElement('span');
        oldSpan.className = 't-subtle-old';
        oldSpan.setAttribute('aria-hidden', 'true');
        oldSpan.textContent = prev.formatted[idx];
        slot.appendChild(oldSpan);
      }
      const newSpan = document.createElement('span');
      newSpan.className = 't-subtle-new';
      newSpan.textContent = ch;
      slot.appendChild(newSpan);
      el.appendChild(slot);
    });

    prevRef.current = { formatted, numeric };
    void el.offsetHeight;
    el.classList.add('is-animating');
  }, [formatted, numeric]);

  return (
    <span
      ref={containerRef}
      aria-label={`Rp ${formatted}`}
      className="t-subtle-number text-4xl sm:text-[2.75rem] font-extrabold text-blue-950 tracking-tight leading-none"
    >
      {formatted}
    </span>
  );
}

export default function Pricing() {
  const [plan, setPlan] = useState<BillingPlanType>('quarterly');
  const [activePromo, setActivePromo] = useState<PromoPreset>(() =>
    getActivePromo()
  );

  const pillRef = useRef<HTMLSpanElement | null>(null);
  const quarterlyBtnRef = useRef<HTMLButtonElement | null>(null);
  const monthlyBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    let active = true;
    fetchSyncedPromoCampaign(getActivePromo()).then((synced) => {
      if (active) setActivePromo(synced);
    });
    return () => {
      active = false;
    };
  }, []);

  const syncPill = useCallback((target: BillingPlanType, animate: boolean) => {
    const pill = pillRef.current;
    const btn =
      target === 'quarterly' ? quarterlyBtnRef.current : monthlyBtnRef.current;
    if (!pill || !btn) return;

    if (!animate) {
      const prevTransition = pill.style.transition;
      pill.style.transition = 'none';
      pill.style.transform = `translateX(${btn.offsetLeft}px)`;
      pill.style.width = `${btn.offsetWidth}px`;
      void pill.offsetWidth;
      pill.style.transition = prevTransition;
    } else {
      pill.style.transform = `translateX(${btn.offsetLeft}px)`;
      pill.style.width = `${btn.offsetWidth}px`;
    }
  }, []);

  useLayoutEffect(() => {
    syncPill(plan, false);
    let active = true;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) syncPill(plan, false);
      });
    }
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onResize = () => syncPill(plan, false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [plan, syncPill]);

  const handleSelectPlan = (next: BillingPlanType) => {
    if (next === plan) return;
    setPlan(next);
    syncPill(next, true);
  };

  const planLabel = plan === 'quarterly' ? 'Paket 3 Bulan' : 'Bulanan';

  const buildWhatsAppUrl = (
    pkgTitle: string,
    promoPriceFormatted: string,
    periodSuffix: string
  ) => {
    const text = `Halo Sensei, saya tertarik daftar ${pkgTitle} (${planLabel}, Rp ${promoPriceFormatted}${periodSuffix}) dengan ${activePromo.badgeLabel}. Boleh info jadwal dan pendaftarannya?`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="harga" className="py-16 sm:py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Pilihan akses LMS mandiri dan program N5 */}
        <div id="harga-mandiri" className="mt-16 border-t border-slate-200 pt-12 scroll-mt-20">
          <Reveal className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-blue-950 tracking-tight">
              Pilih Cara Belajar yang Sesuai Kebutuhanmu
            </h3>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Mulai dari App Only untuk belajar mandiri sesuai ritmemu. Jika masih ingin mencoba, tersedia N5 gratis. Butuh arahan langsung? Pilih program pendampingan di bawah.
            </p>
          </Reveal>

          <div className="mt-8 grid md:grid-cols-3 gap-5 max-w-6xl mx-auto items-stretch">
            <article className="rounded-2xl border-2 border-blue-950/15 bg-blue-50/30 p-6 flex flex-col shadow-sm">
              <span className="self-start rounded-full bg-slate-100 text-blue-950 px-3 py-1 text-xs font-bold">
                App Only · Belajar mandiri
              </span>
              <h4 className="mt-4 text-xl font-extrabold text-blue-950">App Only N4</h4>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Akses DinJP LMS N4 untuk belajar mandiri sesuai ritmemu.
              </p>
              <div className="mt-5 space-y-2">
                <p className="text-sm text-slate-600">30 hari <strong className="text-blue-950">Rp49.000</strong></p>
                <p className="text-sm text-slate-600">Lifetime <strong className="text-blue-950">Rp199.000</strong></p>
              </div>
              <a
                href="https://dinjp-lms.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press mt-auto pt-6"
              >
                <span className="w-full min-h-[46px] inline-flex items-center justify-center rounded-xl bg-blue-950 hover:bg-blue-900 px-5 py-3 text-white text-sm font-bold">
                  Buka DinJP LMS
                </span>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Halo Sensei, saya ingin bertanya tentang paket App Only N4.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 text-center text-sm font-semibold text-blue-900 underline underline-offset-4"
              >
                Tanya Sensei (opsional)
              </a>
            </article>



            <article className="rounded-2xl border-2 border-blue-950/15 bg-blue-50/30 p-6 flex flex-col shadow-sm">
              <span className="self-start rounded-full bg-slate-100 text-blue-950 px-3 py-1 text-xs font-bold">
                App Only · Belajar mandiri
              </span>
              <h4 className="mt-4 text-xl font-extrabold text-blue-950">App Only N3</h4>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Akses DinJP LMS N3 untuk belajar mandiri sesuai ritmemu.
              </p>
              <div className="mt-5 space-y-2">
                <p className="text-sm text-slate-600">30 hari <strong className="text-blue-950">Rp59.000</strong></p>
                <p className="text-sm text-slate-600">Lifetime <strong className="text-blue-950">Rp299.000</strong></p>
              </div>
              <a
                href="https://dinjp-lms.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press mt-auto pt-6"
              >
                <span className="w-full min-h-[46px] inline-flex items-center justify-center rounded-xl bg-blue-950 hover:bg-blue-900 px-5 py-3 text-white text-sm font-bold">
                  Buka DinJP LMS
                </span>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Halo Sensei, saya ingin bertanya tentang paket App Only N3.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 text-center text-sm font-semibold text-blue-900 underline underline-offset-4"
              >
                Tanya Sensei (opsional)
              </a>
            </article>

            <article className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 flex flex-col">
              <span className="self-start rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 text-xs font-bold">
                Coba gratis
              </span>
              <h4 className="mt-4 text-xl font-extrabold text-blue-950">N5 Mandiri</h4>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Mulai belajar dasar Bahasa Jepang dengan materi JLPT N5 di DinJP LMS.
              </p>
              <p className="mt-5 text-3xl font-extrabold text-blue-950">Rp0</p>
              <a
                href="https://dinjp-lms.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press mt-auto pt-6"
              >
                <span className="w-full min-h-[46px] inline-flex items-center justify-center rounded-xl bg-blue-950 hover:bg-blue-900 px-5 py-3 text-white text-sm font-bold">
                  Mulai N5 Gratis
                </span>
              </a>
            </article>
          </div>

          <div className="mt-6 max-w-6xl mx-auto rounded-2xl border border-red-200 bg-red-50/60 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <span className="text-xs font-bold text-red-700">Program pendampingan 3 bulan</span>
              <h4 className="mt-1 text-xl font-extrabold text-blue-950">Kelas N5 Bersama Sensei</h4>
              <p className="mt-1 text-sm text-slate-600">
                Untuk pemula yang ingin belajar dari awal dengan pendampingan langsung.
              </p>
              <p className="mt-3 text-2xl font-extrabold text-blue-950">Rp999.000 <span className="text-sm font-semibold text-slate-500">/ 3 bulan</span></p>
            </div>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Halo Sensei, saya tertarik dengan Kelas N5 bersama Sensei. Boleh info jadwal dan pendaftarannya?')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press shrink-0 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 hover:bg-red-600 px-6 py-3 text-white text-sm font-bold"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              Konsultasi &amp; Daftar via WA
            </a>
          </div>
        </div>

        <Reveal className="text-center max-w-2xl mx-auto">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-bold mb-4">
            <span>{activePromo.badgeLabel}</span>
            <span className="text-red-300" aria-hidden="true">
              ·
            </span>
            <span className="text-blue-950 font-semibold">
              {activePromo.endDateLabel}
            </span>
          </div>

          <h2 id="harga-pendampingan" className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight scroll-mt-20">
            Belajar dengan Pendampingan Sensei
          </h2>
          <p className="mt-3.5 text-slate-600 text-base sm:text-lg leading-relaxed">
            Kalau kamu membutuhkan arahan, evaluasi, dan sesi belajar langsung, pilih program pendampingan sesuai level JLPT-mu.
          </p>

          {/* Sliding pill toggle: Paket 3 Bulan | Bulanan */}
          <div className="mt-8 flex flex-col items-center">
            <div
              className="t-tabs"
              role="tablist"
              aria-label="Pilih skema Paket 3 Bulan atau Bulanan"
            >
              <span ref={pillRef} className="t-tabs-pill" aria-hidden="true" />
              <button
                ref={quarterlyBtnRef}
                type="button"
                role="tab"
                aria-selected={plan === 'quarterly'}
                onClick={() => handleSelectPlan('quarterly')}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    monthlyBtnRef.current?.focus();
                    handleSelectPlan('monthly');
                  }
                }}
                className="t-tab"
              >
                Paket 3 Bulan
              </button>
              <button
                ref={monthlyBtnRef}
                type="button"
                role="tab"
                aria-selected={plan === 'monthly'}
                onClick={() => handleSelectPlan('monthly')}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    quarterlyBtnRef.current?.focus();
                    handleSelectPlan('quarterly');
                  }
                }}
                className="t-tab"
              >
                Bulanan
              </button>
            </div>

            <p
              key={plan}
              className="t-caption-swap mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 font-medium"
            >
              <Clock className="w-4 h-4 text-blue-900 shrink-0" aria-hidden="true" />
              {plan === 'quarterly'
                ? 'Paket 3 Bulan hemat Rp151rb dibanding bayar bulanan + sudah termasuk akses LMS'
                : 'Pembayaran fleksibel per bulan · Weekdays 18.00 WIB (20.00 JST) & Weekend fleksibel'}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-2 gap-7 lg:gap-8 max-w-5xl mx-auto items-stretch">
          {packages.map((pkg, i) => {
            const priceInfo = resolvePackagePrice(activePromo, pkg.level, plan);
            const altPriceInfo = resolvePackagePrice(
              activePromo,
              pkg.level,
              plan === 'quarterly' ? 'monthly' : 'quarterly'
            );
            const periodSuffix = plan === 'quarterly' ? '/3 bulan' : '/bulan';

            return (
              <Reveal key={pkg.level} delay={i * 90} className="flex">
                <article
                  className={`card-interactive relative w-full rounded-3xl p-6 sm:p-8 flex flex-col ${
                    pkg.highlight
                      ? 'border-2 border-red-600 bg-gradient-to-b from-red-50/60 via-white to-white shadow-xl shadow-blue-950/10'
                      : 'border border-slate-200 bg-white shadow-md shadow-slate-900/5 hover:border-blue-900/30 hover:shadow-xl'
                  }`}
                >
                  {pkg.highlight && (
                    <span className="absolute -top-3.5 right-6 inline-flex items-center px-3.5 py-1 rounded-full bg-red-700 text-white text-xs font-bold tracking-wide shadow-md shadow-slate-900/15">
                      Paling Banyak Dipilih
                    </span>
                  )}

                  {/* Active Promo Strip */}
                  <div className="mb-3 inline-flex items-center self-start px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-[11px] font-bold">
                    <span>{activePromo.badgeLabel}</span>
                  </div>

                  {/* Level badge + plan badge */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold tracking-wide whitespace-nowrap ${
                        pkg.highlight
                          ? 'bg-red-700 text-white'
                          : 'bg-blue-950 text-white'
                      }`}
                    >
                      {pkg.level}
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold whitespace-nowrap">
                      {planLabel} · Termasuk {pkg.lmsLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl sm:text-2xl font-extrabold text-blue-950 tracking-tight">
                    {pkg.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {pkg.subtitle}
                  </p>

                  {/* Price display with strikethrough, Hemat Rp151rb pill & bonus note */}
                  <div className="mt-6 pb-6 border-b border-slate-200/80 space-y-2">
                    {priceInfo.hasDiscount && (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm sm:text-base font-semibold text-slate-500 line-through tabular-nums">
                          Rp {priceInfo.originalFormatted}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold whitespace-nowrap">
                          Hemat Rp151rb vs Bulanan (Diskon{' '}
                          {priceInfo.discountPercent}%)
                        </span>
                      </div>
                    )}

                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      <span className="text-base font-bold text-slate-600">
                        Rp
                      </span>
                      <AnimatedPrice
                        formatted={priceInfo.promoFormatted}
                        numeric={priceInfo.promoNumeric}
                      />
                      <span className="text-sm font-medium text-slate-600">
                        {periodSuffix}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-slate-600">
                      {plan === 'quarterly'
                        ? `Atau pembayaran bulanan: Rp ${altPriceInfo.promoFormatted}/bulan`
                        : `Lebih hemat Rp151rb dengan Paket 3 Bulan: Rp ${altPriceInfo.promoFormatted}`}
                    </p>

                    {activePromo.bonusText && (
                      <div className="pt-1 flex items-start gap-2 text-xs font-semibold text-blue-950">
                        <Gift className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <span>{activePromo.bonusText}</span>
                      </div>
                    )}
                  </div>

                  {/* Highlighted guarantee band on BOTH JLPT N4 & N3 */}
                  <div className="mt-6 -mx-6 sm:-mx-8 px-6 sm:px-8 py-3.5 border-y border-red-200 bg-red-50/85 flex items-start gap-3">
                    <ShieldCheck
                      className="shrink-0 mt-0.5 w-5 h-5 text-red-700"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-blue-950 text-sm">
                          Garansi Belajar Sampai Lulus
                        </span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-red-700 text-white text-[11px] font-bold tracking-wide">
                          Kehadiran ≥90%
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-700 leading-relaxed">
                        Belum lulus ujian? Kamu bisa ikut mengulang kelas{' '}
                        {pkg.level} di batch berikutnya tanpa biaya kelas
                        tambahan (syarat kehadiran minimal 90%).
                      </p>
                    </div>
                  </div>

                  {/* Features list */}
                  <ul className="mt-6 space-y-3 flex-1">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <span
                          className={`shrink-0 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center ${
                            pkg.highlight ? 'bg-red-600' : 'bg-blue-950'
                          }`}
                        >
                          <Check className="w-3 h-3 text-white" strokeWidth={3} />
                        </span>
                        <span className="text-slate-700 text-sm leading-relaxed">
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Dynamic WhatsApp CTA */}
                  <div className="mt-8 pt-2">
                    <a
                      href={buildWhatsAppUrl(
                        pkg.title,
                        priceInfo.promoFormatted,
                        periodSuffix
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn-press w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                        pkg.highlight
                          ? 'bg-red-700 hover:bg-red-600 text-white shadow-lg shadow-slate-900/15 focus-visible:ring-red-700'
                          : 'bg-blue-950 hover:bg-blue-900 text-white shadow-lg shadow-blue-950/20 focus-visible:ring-blue-950'
                      }`}
                    >
                      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>
                        Daftar {pkg.level} ({planLabel}) via WA
                      </span>
                    </a>
                    <p className="mt-3 text-center text-xs text-slate-600 font-medium leading-relaxed">
                      Weekdays 18.00 WIB (20.00 JST) &amp; Weekend fleksibel ·
                      Konsultasi level gratis via WA
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>


      </div>
    </section>
  );
}
