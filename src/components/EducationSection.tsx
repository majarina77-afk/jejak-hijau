import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Square } from 'lucide-react';
import {
  CHATBOT_URL,
  EDUCATION_MODULES,
  UPCYCLING_IMAGE,
  type EducationModule,
} from '../data/content';
import { ResilientImage } from './ResilientImage';

interface EducationSectionProps {
  activeModuleId: EducationModule['id'];
  onChangeModule: (id: EducationModule['id']) => void;
}

export function EducationSection({
  activeModuleId,
  onChangeModule,
}: EducationSectionProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({
    'prinsip-1': true,
    'upcycling-1': true,
  });

  const activeModule =
    EDUCATION_MODULES.find((item) => item.id === activeModuleId) ??
    EDUCATION_MODULES[0];

  const toggleChecklistItem = (id: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const completedCount = activeModule.checklist.filter(
    (item) => checkedItems[item.id]
  ).length;

  return (
    <section
      id="edukasi"
      className="scroll-mt-20 border-y border-[#E7E1D3] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section header */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-medium text-[#7F6248] sm:text-sm">
            <span>Edukasi Sustainability &amp; Upcycling</span>
            <span aria-hidden="true">·</span>
            <span>3 Panduan Praktis</span>
          </div>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-[1.18] tracking-tight text-[#1F2C24]">
            Pahami Prinsipnya, Praktikkan Langsung di Rumah
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5E6D63]">
            Pilih salah satu topik di bawah untuk membaca panduan praktis, perbandingan
            kebiasaan harian, dan daftar aksi yang bisa kamu centang langsung.
          </p>
        </div>

        {/* Asymmetric 2-column interactive editorial reader */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: 3 interactive educational module cards */}
          <div
            role="tablist"
            aria-label="Topik edukasi sustainability dan upcycling"
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {EDUCATION_MODULES.map((module) => {
              const isActive = module.id === activeModule.id;
              return (
                <button
                  key={module.id}
                  id={module.id === 'upcycling' ? 'upcycling-card' : undefined}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeModule(module.id)}
                  className={`group w-full rounded-2xl border p-6 text-left transition-all duration-150 ${
                    isActive
                      ? 'border-[#3A5A46] bg-[#FAF8F3]'
                      : 'border-[#E7E1D3] bg-white hover:border-[#C5BCAC] hover:bg-[#FAF8F3]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 text-xs text-[#5E6D63]">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-semibold tabular-nums text-[#7F6248]">
                        {module.number}
                      </span>
                      <span>{module.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{module.readTime}</span>
                    </div>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-medium leading-snug text-[#1F2C24]">
                    {module.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#5E6D63]">
                    {module.summary}
                  </p>

                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A5A46]">
                    <span>
                      {isActive ? 'Sedang ditampilkan' : 'Baca panduan praktis'}
                    </span>
                    <ArrowRight
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        isActive ? 'translate-x-0.5' : 'group-hover:translate-x-1'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Interactive practical guide & habit checklist panel */}
          <div
            role="tabpanel"
            aria-label={activeModule.title}
            className="rounded-2xl border border-[#E7E1D3] bg-[#FAF8F3] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7E1D3] pb-5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#5E6D63]">
                <span className="font-display font-semibold tabular-nums text-[#7F6248]">
                  {activeModule.number}
                </span>
                <span>{activeModule.category}</span>
                <span aria-hidden="true">·</span>
                <span>Panduan Praktis Rumah</span>
              </div>
              <span className="text-xs font-semibold tabular-nums text-[#3A5A46]">
                {completedCount}/{activeModule.checklist.length} langkah diterapkan
              </span>
            </div>

            <h3 className="mt-6 font-display text-2xl font-medium leading-snug text-[#1F2C24]">
              {activeModule.title}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-[#3D4D43] sm:text-base">
              {activeModule.explanation}
            </p>

            {/* Editorial principle takeaway (clean subtle surface, no thick left border) */}
            <blockquote className="mt-6 rounded-xl border border-[#E2DCCE] bg-white px-5 py-4">
              <p className="font-display text-base italic leading-relaxed text-[#1F2C24]">
                “{activeModule.principleQuote}”
              </p>
            </blockquote>

            {/* Practical Swap Table */}
            <div className="mt-7">
              <h4 className="font-sans text-sm font-semibold text-[#1F2C24]">
                Perubahan Kecil yang Berdampak
              </h4>
              <div className="mt-3 divide-y divide-[#E7E1D3] rounded-xl border border-[#E7E1D3] bg-white">
                {activeModule.swaps.map((swap) => (
                  <div
                    key={swap.from}
                    className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:gap-5"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#7F6248]">
                        Kebiasaan lama
                      </p>
                      <p className="mt-1 text-sm text-[#5E6D63]">{swap.from}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#3A5A46]">
                        Langkah minim sampah
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#1F2C24]">
                        {swap.to}
                      </p>
                      <p className="mt-1 text-xs text-[#5E6D63]">{swap.impact}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Home Action Checklist */}
            <div className="mt-7">
              <div className="flex items-center justify-between gap-4">
                <h4 className="font-sans text-sm font-semibold text-[#1F2C24]">
                  Checklist Aksi di Rumah
                </h4>
                <span className="text-xs text-[#5E6D63]">
                  Klik untuk menandai progresmu
                </span>
              </div>

              <div className="mt-3 space-y-2.5">
                {activeModule.checklist.map((step) => {
                  const isChecked = Boolean(checkedItems[step.id]);
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => toggleChecklistItem(step.id)}
                      className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-colors duration-150 ${
                        isChecked
                          ? 'border-[#C3D4C7] bg-[#F1F5F2]'
                          : 'border-[#E7E1D3] bg-white hover:border-[#C5BCAC]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-colors duration-150 ${
                          isChecked
                            ? 'bg-[#3A5A46] text-white'
                            : 'text-[#8C8375]'
                        }`}
                        aria-hidden="true"
                      >
                        {isChecked ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Square className="h-4 w-4" />
                        )}
                      </span>
                      <div>
                        <p
                          className={`text-sm font-semibold ${
                            isChecked
                              ? 'text-[#2C4636] line-through decoration-[#3A5A46]/50'
                              : 'text-[#1F2C24]'
                          }`}
                        >
                          {step.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#5E6D63]">
                          {step.detail}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E7E1D3] pt-5">
              <p className="text-xs text-[#5E6D63]">
                Punya situasi khusus di rumah atau kos?
              </p>
              <a
                href={CHATBOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#3A5A46] underline-offset-4 transition-colors hover:text-[#2C4636] hover:underline"
              >
                <span>Tanyakan langsung ke AI Chatbot</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Dedicated Upcycling Visual Spotlight Strip (anchor target for #upcycling) */}
        <div
          id="upcycling"
          className="mt-14 scroll-mt-24 overflow-hidden rounded-2xl border border-[#E7E1D3] bg-[#FAF8F3]"
        >
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ResilientImage
                src={UPCYCLING_IMAGE}
                alt="Toples kaca bekas selai dan botol kaca yang di-upcycling menjadi wadah bumbu, pasta, dan teh estetik di rak kayu dapur"
                fallbackTitle="Inspirasi Upcycling Wadah Kaca"
                className="aspect-[4/3] w-full object-cover lg:h-full lg:aspect-auto"
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div className="flex items-center gap-2 text-xs font-medium text-[#7F6248]">
                <span>Sorotan Upcycling Dapur</span>
                <span aria-hidden="true">·</span>
                <span>Nol Biaya Beli Wadah</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-medium leading-snug text-[#1F2C24]">
                Sulap Toples Kaca &amp; Botol Bekas Jadi Rak Bumbu Estetik dalam 15 Menit
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#3D4D43] sm:text-base">
                Toples selai, botol kopi kaca, dan kemasan saus punya penutup kedap yang
                ideal untuk menyimpan pasta, biji kopi, daun teh, dan rempah kering.
                Bersihkan label dengan rendaman air hangat plus olesan minyak sayur dan
                baking soda, lalu ikat label kertas kraft dengan tali rami.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E7E1D3] pt-5 sm:grid-cols-3">
                <div>
                  <p className="font-display text-sm font-medium tabular-nums text-[#7F6248]">
                    Langkah 01
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#3D4D43]">
                    Rendam toples di air hangat bersabun 15 menit hingga kertas label lepas.
                  </p>
                </div>
                <div>
                  <p className="font-display text-sm font-medium tabular-nums text-[#7F6248]">
                    Langkah 02
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#3D4D43]">
                    Gosok sisa lem dengan campuran minyak sayur &amp; baking soda, lalu bilas.
                  </p>
                </div>
                <div>
                  <p className="font-display text-sm font-medium tabular-nums text-[#7F6248]">
                    Langkah 03
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#3D4D43]">
                    Keringkan total, isi bahan dapur kering, dan beri label nama yang rapi.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
