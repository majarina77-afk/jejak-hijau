import { ArrowUpRight, Instagram, Sprout } from 'lucide-react';
import { CHATBOT_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/content';

interface FooterProps {
  onSelectUpcycling: () => void;
}

export function Footer({ onSelectUpcycling }: FooterProps) {
  return (
    <footer className="border-t border-[#E7E1D3] bg-[#FAF8F3] py-14 text-[#3D4D43]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <a
              href="#"
              className="inline-flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-[#1F2C24]"
            >
              <Sprout className="h-5 w-5 text-[#3A5A46]" aria-hidden="true" />
              <span>JejakHijau.eco</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5E6D63]">
              Kampanye gaya hidup minim sampah dan produk harian ramah lingkungan dari
              rumah. Karena perubahan besar dimulai dari kebiasaan sederhana yang
              konsisten.
            </p>
            <div className="mt-5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F2C24] underline-offset-4 transition-colors hover:text-[#3A5A46] hover:underline"
              >
                <Instagram className="h-4 w-4 text-[#7F6248]" aria-hidden="true" />
                <span>{INSTAGRAM_HANDLE}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#5E6D63]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-sm font-semibold text-[#1F2C24]">
              Tautan Cepat
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#5E6D63]">
              <li>
                <a
                  href="#edukasi"
                  className="underline-offset-4 transition-colors hover:text-[#1F2C24] hover:underline"
                >
                  Edukasi
                </a>
              </li>
              <li>
                <a
                  href="#upcycling"
                  onClick={onSelectUpcycling}
                  className="underline-offset-4 transition-colors hover:text-[#1F2C24] hover:underline"
                >
                  Upcycling
                </a>
              </li>
              <li>
                <a
                  href="#produk"
                  className="underline-offset-4 transition-colors hover:text-[#1F2C24] hover:underline"
                >
                  Produk
                </a>
              </li>
              <li>
                <a
                  href="#konsultasi-ai"
                  className="underline-offset-4 transition-colors hover:text-[#1F2C24] hover:underline"
                >
                  Konsultasi AI
                </a>
              </li>
            </ul>
          </div>

          {/* Direct AI Chatbot consultation */}
          <div className="md:col-span-4">
            <h2 className="font-sans text-sm font-semibold text-[#1F2C24]">
              Konsultasi AI Chatbot
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5E6D63]">
              Punya pertanyaan seputar kompos rumah tangga, pengurangan plastik dapur,
              atau pemilihan starter kit? Tanyakan langsung secara gratis 1-on-1.
            </p>
            <div className="mt-5">
              <a
                href={CHATBOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#3A5A46] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2C4636]"
              >
                <span>Buka AI Chatbot Gratis</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E7E1D3] pt-6 text-xs text-[#5E6D63] sm:flex-row sm:items-center">
          <p>© 2026 JejakHijau.eco. Langkah kecil untuk bumi lestari.</p>
          <p>
            Ikuti tips minim sampah harian di Instagram{' '}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1F2C24] hover:text-[#3A5A46]"
            >
              {INSTAGRAM_HANDLE}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
