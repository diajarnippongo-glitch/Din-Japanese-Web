export type PromoId =
  | 'tahun-baru'
  | 'ramadhan'
  | 'jlpt-juli'
  | 'kemerdekaan'
  | 'jlpt-desember'
  | 'akhir-tahun'
  | 'default';

export type PricingLevel = 'JLPT N4' | 'JLPT N3';
export type BillingPlanType = 'quarterly' | 'monthly';

export interface PricePair {
  original: number;
  promo: number;
}

export interface PromoPreset {
  id: PromoId | string;
  badgeLabel: string;
  bannerText: string;
  bonusText: string;
  endDateLabel: string;
  targetPackage?: string;
  discountPercent?: number;
  overridePrices?: Record<PricingLevel, Record<BillingPlanType, PricePair>>;
}

/**
 * Set ke `null` untuk mode jadwal otomatis WIB (Asia/Jakarta).
 * Untuk testing atau memaksa promo tertentu aktif kapan saja, isi dengan PromoId,
 * misalnya: `'tahun-baru'`, `'ramadhan'`, `'kemerdekaan'`, `'jlpt-juli'`, `'jlpt-desember'`, `'akhir-tahun'`.
 */
export const MANUAL_OVERRIDE_ID: PromoId | null = null;

/**
 * Harga normal & harga promo standar Kelas Intensif JLPT N4 & N3:
 * - N4: Bulanan Rp550.000/bln | Paket 3 Bulan Coret Rp2.199.000 -> Rp1.499.000 (Hemat Rp151rb vs 3x bulanan)
 * - N3: Bulanan Rp650.000/bln | Paket 3 Bulan Coret Rp2.799.000 -> Rp1.799.000 (Hemat Rp151rb vs 3x bulanan)
 */
export const BASE_NORMAL_PRICES: Record<
  PricingLevel,
  Record<BillingPlanType, number>
> = {
  'JLPT N4': {
    quarterly: 2199000,
    monthly: 550000,
  },
  'JLPT N3': {
    quarterly: 2799000,
    monthly: 650000,
  },
};

const STANDARD_PROMO_PRICES: Record<
  PricingLevel,
  Record<BillingPlanType, PricePair>
> = {
  'JLPT N4': {
    quarterly: { original: 2199000, promo: 1499000 },
    monthly: { original: 550000, promo: 550000 },
  },
  'JLPT N3': {
    quarterly: { original: 2799000, promo: 1799000 },
    monthly: { original: 650000, promo: 650000 },
  },
};

/**
 * Rentang tanggal Ramadhan & Lebaran per tahun (format MMDD, mudah diedit tiap tahun).
 */
export const RAMADHAN_LEBARAN_RANGES: Record<
  number,
  { start: number; end: number; endDateLabel: string }
> = {
  2025: { start: 225, end: 410, endDateLabel: 'Berakhir 10 April' },
  2026: { start: 215, end: 331, endDateLabel: 'Berakhir 31 Maret' },
  2027: { start: 205, end: 320, endDateLabel: 'Berakhir 20 Maret' },
  2028: { start: 125, end: 310, endDateLabel: 'Berakhir 10 Maret' },
};

export const PROMO_PRESETS: Record<PromoId, PromoPreset> = {
  'tahun-baru': {
    id: 'tahun-baru',
    badgeLabel: 'Bonus Spesial Tahun Baru',
    bannerText:
      'Resolusi lulus JLPT tahun ini! Nikmati harga spesial paket 3 bulan & bonus akses Web App DinJP LMS.',
    bonusText: 'Sudah termasuk akses LMS sesuai level & Modul PDF persiapan JLPT',
    endDateLabel: 'Berlaku 26 Des – 10 Jan',
    targetPackage: 'all',
    overridePrices: STANDARD_PROMO_PRICES,
  },
  ramadhan: {
    id: 'ramadhan',
    badgeLabel: 'Bonus Spesial Ramadhan & Lebaran',
    bannerText:
      'Tetap produktif belajar di bulan suci dengan potongan biaya paket 3 bulan & bonus modul belajar.',
    bonusText: 'Sudah termasuk akses LMS, Flashcard Anki & Modul PDF Ramadhan',
    endDateLabel: 'Promo Spesial Ramadhan',
    targetPackage: 'all',
    overridePrices: STANDARD_PROMO_PRICES,
  },
  'jlpt-juli': {
    id: 'jlpt-juli',
    badgeLabel: 'Promo Fokus JLPT Juli',
    bannerText:
      'Kebut persiapan ujian JLPT Juli bersama kelas kecil maks. 10 siswa & bedah soal intensif.',
    bonusText: 'Sudah termasuk akses LMS CBT Try Out & Bank Soal JLPT Juli',
    endDateLabel: 'Berlaku 1 Mei – 30 Jun',
    targetPackage: 'all',
    overridePrices: STANDARD_PROMO_PRICES,
  },
  kemerdekaan: {
    id: 'kemerdekaan',
    badgeLabel: 'Promo Spesial Kemerdekaan',
    bannerText:
      'Semangat 17 Agustus! Dapatkan potongan paket 3 bulan & bonus akses penuh Web App DinJP LMS.',
    bonusText: 'Sudah termasuk akses LMS DinJP & Modul PDF Kemerdekaan',
    endDateLabel: 'Berlaku 1 Agu – 25 Agu',
    targetPackage: 'all',
    overridePrices: STANDARD_PROMO_PRICES,
  },
  'jlpt-desember': {
    id: 'jlpt-desember',
    badgeLabel: 'Promo Fokus JLPT Desember',
    bannerText:
      'Persiapan matang menuju ujian JLPT Desember dengan bimbingan 8x live class/bulan.',
    bonusText: 'Sudah termasuk akses LMS CBT Try Out & Modul Bedah Soal',
    endDateLabel: 'Berlaku 1 Okt – 30 Nov',
    targetPackage: 'all',
    overridePrices: STANDARD_PROMO_PRICES,
  },
  'akhir-tahun': {
    id: 'akhir-tahun',
    badgeLabel: 'Promo Spesial Akhir Tahun',
    bannerText:
      'Promo Harbolnas & Akhir Tahun! Kunci kursi batch terdekat sebelum kuota 10 siswa penuh.',
    bonusText: 'Sudah termasuk akses LMS DinJP & Modul PDF Akhir Tahun',
    endDateLabel: 'Berlaku 1 Des – 25 Des',
    targetPackage: 'all',
    overridePrices: STANDARD_PROMO_PRICES,
  },
  default: {
    id: 'default',
    badgeLabel: 'Promo Kuota Terbatas',
    bannerText:
      'Harga spesial paket 3 bulan untuk batch aktif (kuota dibatasi maksimal 10 siswa per kelas).',
    bonusText: 'Sudah termasuk akses Web App DinJP LMS & Flashcard Anki',
    endDateLabel: 'Selama kuota batch tersedia',
    targetPackage: 'all',
    overridePrices: STANDARD_PROMO_PRICES,
  },
};

function getJakartaDateParts(now: Date = new Date()): {
  year: number;
  month: number;
  day: number;
  mmdd: number;
} {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const parts = formatter.formatToParts(now);
  const year = Number(
    parts.find((p) => p.type === 'year')?.value ?? now.getFullYear()
  );
  const month = Number(
    parts.find((p) => p.type === 'month')?.value ?? now.getMonth() + 1
  );
  const day = Number(
    parts.find((p) => p.type === 'day')?.value ?? now.getDate()
  );
  return { year, month, day, mmdd: month * 100 + day };
}

export function getActivePromo(now: Date = new Date()): PromoPreset {
  if (MANUAL_OVERRIDE_ID && PROMO_PRESETS[MANUAL_OVERRIDE_ID]) {
    return PROMO_PRESETS[MANUAL_OVERRIDE_ID];
  }

  const { year, mmdd } = getJakartaDateParts(now);

  if (mmdd >= 1226 || mmdd <= 110) {
    return PROMO_PRESETS['tahun-baru'];
  }

  const ramadhanRange = RAMADHAN_LEBARAN_RANGES[year];
  if (ramadhanRange && mmdd >= ramadhanRange.start && mmdd <= ramadhanRange.end) {
    return {
      ...PROMO_PRESETS.ramadhan,
      endDateLabel: ramadhanRange.endDateLabel,
    };
  }

  if (mmdd >= 501 && mmdd <= 630) {
    return PROMO_PRESETS['jlpt-juli'];
  }

  if (mmdd >= 801 && mmdd <= 825) {
    return PROMO_PRESETS.kemerdekaan;
  }

  if (mmdd >= 1001 && mmdd <= 1130) {
    return PROMO_PRESETS['jlpt-desember'];
  }

  if (mmdd >= 1201 && mmdd <= 1225) {
    return PROMO_PRESETS['akhir-tahun'];
  }

  return PROMO_PRESETS.default;
}

/**
 * Sinkronisasi opsional dengan tabel `promo_campaigns` di Supabase (jika env VITE_SUPABASE_* aktif).
 * Jika tidak tersedia / offline, otomatis memakai preset WIB dari `getActivePromo()`.
 */
export async function fetchSyncedPromoCampaign(
  fallbackPromo: PromoPreset
): Promise<PromoPreset> {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as
    | string
    | undefined;

  if (!supabaseUrl || !supabaseAnonKey || !supabaseUrl.startsWith('http')) {
    return fallbackPromo;
  }

  try {
    const endpoint = `${supabaseUrl.replace(/\/$/, '')}/rest/v1/promo_campaigns?is_active=eq.true&order=updated_at.desc&limit=1`;
    const res = await fetch(endpoint, {
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
      },
    });
    if (!res.ok) return fallbackPromo;

    const rows = (await res.json()) as Array<{
      slug?: string;
      badge_label?: string;
      bonus_note?: string;
      target_package?: string;
      pricing_json?: Record<
        string,
        Record<string, { original_price?: number; promo_price?: number }>
      >;
    }>;

    const row = rows?.[0];
    if (!row) return fallbackPromo;

    const target = row.target_package || 'all';
    const appliesToN4 = target === 'all' || target === 'n4_mentoring';
    const appliesToN3 = target === 'all' || target === 'n3_mentoring';
    if (!appliesToN4 && !appliesToN3) return fallbackPromo;

    const pJson = row.pricing_json || {};
    const readPair = (
      tierKey: 'n4_mentoring' | 'n3_mentoring',
      cycle: BillingPlanType,
      level: PricingLevel,
      applies: boolean
    ): PricePair => {
      const def = STANDARD_PROMO_PRICES[level][cycle];
      if (!applies) return def;
      const node = pJson[tierKey]?.[cycle];
      const orig = Number(node?.original_price);
      const prom = Number(node?.promo_price);
      return {
        original: Number.isFinite(orig) && orig > 0 ? orig : def.original,
        promo: Number.isFinite(prom) && prom > 0 ? prom : def.promo,
      };
    };

    return {
      ...fallbackPromo,
      id: row.slug || fallbackPromo.id,
      badgeLabel: row.badge_label || fallbackPromo.badgeLabel,
      bonusText: row.bonus_note || fallbackPromo.bonusText,
      targetPackage: target,
      overridePrices: {
        'JLPT N4': {
          quarterly: readPair('n4_mentoring', 'quarterly', 'JLPT N4', appliesToN4),
          monthly: readPair('n4_mentoring', 'monthly', 'JLPT N4', appliesToN4),
        },
        'JLPT N3': {
          quarterly: readPair('n3_mentoring', 'quarterly', 'JLPT N3', appliesToN3),
          monthly: readPair('n3_mentoring', 'monthly', 'JLPT N3', appliesToN3),
        },
      },
    };
  } catch {
    return fallbackPromo;
  }
}

export function formatIdNumber(value: number): string {
  return Math.round(value).toLocaleString('id-ID');
}

export function resolvePackagePrice(
  promo: PromoPreset,
  level: PricingLevel,
  plan: BillingPlanType
): {
  originalNumeric: number;
  originalFormatted: string;
  promoNumeric: number;
  promoFormatted: string;
  savingsNumeric: number;
  savingsFormatted: string;
  discountPercent: number;
  hasDiscount: boolean;
} {
  const baseNormal = BASE_NORMAL_PRICES[level][plan];
  const override = promo.overridePrices?.[level]?.[plan];

  const originalNumeric = override ? override.original : baseNormal;
  let promoNumeric = override ? override.promo : baseNormal;

  if (!override && promo.discountPercent && promo.discountPercent > 0) {
    promoNumeric = Math.round(
      (originalNumeric * (100 - promo.discountPercent)) / 100
    );
  }

  const savingsNumeric = Math.max(0, originalNumeric - promoNumeric);
  const discountPercent =
    originalNumeric > 0 && savingsNumeric > 0
      ? Math.round((savingsNumeric / originalNumeric) * 100)
      : 0;

  return {
    originalNumeric,
    originalFormatted: formatIdNumber(originalNumeric),
    promoNumeric,
    promoFormatted: formatIdNumber(promoNumeric),
    savingsNumeric,
    savingsFormatted: formatIdNumber(savingsNumeric),
    discountPercent,
    hasDiscount: savingsNumeric > 0,
  };
}
