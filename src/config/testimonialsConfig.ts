export interface TestimonialItem {
  id: string;
  imagePath: string;
  studentName: string;
  programTag: string;
  quote: string;
  resultBadge: string;
}

/**
 * Ubah menjadi `true` setelah foto testimoni dimasukkan ke `public/images/testimonials/`
 * dan daftar `testimonials` di bawah sudah diisi.
 */
export const TESTIMONIALS_ENABLED = false;

export const testimonials: TestimonialItem[] = [
  // Contoh pengisian saat foto sudah siap:
  // {
  //   id: 'testi-01',
  //   imagePath: '/images/testimonials/testi-01.webp',
  //   studentName: 'Budi Santoso',
  //   programTag: 'Kelas Live JLPT N4',
  //   quote: 'Bedah soal dan Flashcard Anki sangat membantu, alhamdulillah lulus N4 sekali coba!',
  //   resultBadge: 'Lulus JLPT N4',
  // },
];
