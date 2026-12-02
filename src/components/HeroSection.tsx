import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CHATBOT_URL, HERO_IMAGE, INSTAGRAM_HANDLE } from '../data/content';
import { ResilientImage } from './ResilientImage';

const HERO_PILLARS = [
  {
    number: '01.',
    title: 'Habiskan Barang Lama Dulu',
    description:
      'Mulai dari apa yang sudah ada di dapur dan kamar mandi tanpa perlu belanja impulsif.',
  },
  {
    number: '02.',
    title: 'Kurangi Mikroplastik Harian',
    description:
      'Ganti perlengkapan basah berbahan busa dan plastik sekali pakai ke material nabati yang aman.',
  },
  {
    number: '03.',
    title: 'Pendampingan 1-on-1 Gratis',
    description:
      'Diskusikan kebiasaan rumah dan anggaranmu langsung lewat Asisten AI JejakHijau kapan saja.',
  },
];

export function HeroSection() {
  return (
    <section className="bg-[#FAF8F3] pb-16 pt-10 sm:pt-14 lg:pb-24 lg:pt-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial copy column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5E6D63] sm:text-sm">
                <span>Kampanye Gaya Hidup Minim Sampah</span>
                <span aria-hidden="true">·</span>
                <span>{INSTAGRAM_HANDLE}</span>
              </div>

              <h1 className="mt-5 font-display text-[clamp(2.15rem,3.8vw,3.45rem)] font-medium leading-[1.12] tracking-tight text-[#1F2C24]">
                Mulai Gaya Hidup Minim Sampah dari Rumah, Langkah Kecil untuk Bumi Lestari
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#3D4D43] sm:text-lg">
                Hidup lebih ramah lingkungan tidak harus rumit atau mahal. Mulai dari
                kebiasaan sederhana di dapur, memanfaatkan ulang toples kaca bekas, hingga
                memilih produk harian bebas mikroplastik yang lebih sehat untuk keluarga dan
                bumi.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={CHATBOT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#3A5A46] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2C4636]"
                >
                  <span>Konsultasi 1-on-1 via AI Chatbot</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#produk"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#D8D0C1] bg-white px-6 py-3.5 text-sm font-semibold text-[#1F2C24] transition-colors duration-150 hover:bg-[#F3EFE6]"
                >
                  <span>Lihat Katalog Produk</span>
                  <ArrowDown className="h-4 w-4 shrink-0 text-[#7F6248]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <p className="mt-8 text-xs leading-relaxed text-[#5E6D63]">
              Gratis konsultasi panduan pemula · Pengiriman produk dikemas bebas plastik
              dengan kardus daur ulang
            </p>
          </div>

          {/* Focal lifestyle photography column */}
          <div className="flex flex-col lg:col-span-6">
            <div className="relative h-full overflow-hidden rounded-2xl border border-[#E7E1D3] bg-[#F3EFE6]">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Meja dapur rumah minimalis ramah lingkungan dengan toples kaca berisi oat dan biji kopi, tas belanja katun, peralatan kayu, dan tanaman hijau"
                fallbackTitle="Dapur Minim Sampah JejakHijau.eco"
                className="aspect-[4/3] w-full object-cover lg:h-full lg:aspect-auto"
              />
            </div>
          </div>
        </div>

        {/* Full-width 3-column practical foundation strip */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#E7E1D3] pt-8 md:grid-cols-3 lg:mt-16">
          {HERO_PILLARS.map((pillar) => (
            <div key={pillar.number} className="space-y-2">
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-sm font-medium tabular-nums text-[#7F6248]">
                  {pillar.number}
                </span>
                <h2 className="font-sans text-base font-semibold text-[#1F2C24]">
                  {pillar.title}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-[#5E6D63]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
