import { useState } from 'react';
import { Menu, Sprout, X } from 'lucide-react';
import { CHATBOT_URL } from '../data/content';

interface NavbarProps {
  onSelectUpcycling: () => void;
}

export function Navbar({ onSelectUpcycling }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleUpcyclingClick = () => {
    onSelectUpcycling();
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E1D3] bg-[#FAF8F3]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#"
          className="flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-lg font-semibold tracking-tight text-[#1F2C24] transition-opacity duration-150 hover:opacity-80"
        >
          <Sprout className="h-5 w-5 text-[#3A5A46]" aria-hidden="true" />
          <span>JejakHijau.eco</span>
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 text-sm font-medium text-[#3D4D43] md:flex"
        >
          <a
            href="#edukasi"
            className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#1F2C24] hover:underline"
          >
            Edukasi
          </a>
          <a
            href="#upcycling"
            onClick={onSelectUpcycling}
            className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#1F2C24] hover:underline"
          >
            Upcycling
          </a>
          <a
            href="#produk"
            className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#1F2C24] hover:underline"
          >
            Produk
          </a>
          <a
            href="#konsultasi-ai"
            className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#1F2C24] hover:underline"
          >
            Konsultasi AI
          </a>
        </nav>

        {/* Zone 3: 1 primary pill button */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={CHATBOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 whitespace-nowrap rounded-full bg-[#3A5A46] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2C4636] sm:inline-flex"
          >
            Konsultasi Gratis
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E7E1D3] bg-white text-[#1F2C24] transition-colors duration-150 hover:bg-[#F3EFE6] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E7E1D3] bg-[#FAF8F3] px-6 py-5 md:hidden">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-3 text-base font-medium text-[#1F2C24]">
            <a
              href="#edukasi"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 transition-colors hover:text-[#3A5A46]"
            >
              Edukasi
            </a>
            <a
              href="#upcycling"
              onClick={handleUpcyclingClick}
              className="py-2 transition-colors hover:text-[#3A5A46]"
            >
              Upcycling
            </a>
            <a
              href="#produk"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 transition-colors hover:text-[#3A5A46]"
            >
              Produk
            </a>
            <a
              href="#konsultasi-ai"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 transition-colors hover:text-[#3A5A46]"
            >
              Konsultasi AI
            </a>
            <div className="pt-2">
              <a
                href={CHATBOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#3A5A46] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2C4636]"
              >
                Konsultasi Gratis
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
