import { useState } from 'react';
import { ArrowUpRight, MessageSquareText } from 'lucide-react';
import { CHATBOT_URL, CONSULTATION_SCENARIOS } from '../data/content';

export function AiConsultationSection() {
  const [activeScenarioId, setActiveScenarioId] = useState(
    CONSULTATION_SCENARIOS[0].id
  );

  const activeScenario =
    CONSULTATION_SCENARIOS.find((item) => item.id === activeScenarioId) ??
    CONSULTATION_SCENARIOS[0];

  return (
    <section
      id="konsultasi-ai"
      className="scroll-mt-20 border-t border-[#E7E1D3] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="overflow-hidden rounded-3xl bg-[#24382C] p-7 text-[#FAF8F3] sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Persuasive consultation pitch + primary CTA */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#C3D4C7] sm:text-sm">
                  <span>Konsultasi Intensif 1-on-1</span>
                  <span aria-hidden="true">·</span>
                  <span>Gratis 24 Jam</span>
                </div>

                <h2 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.65rem)] font-medium leading-[1.16] tracking-tight text-white">
                  Butuh Panduan Zero Waste Sesuai Kebiasaan Rumahmu?
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-relaxed tracking-[0.01em] text-[#DDE6DF] sm:text-base">
                  Diskusikan tantangan minim sampahmu secara langsung bersama Asisten AI
                  JejakHijau — mulai dari audit sampah harian, ide upcycling barang bekas
                  di dapur, hingga rekomendasi produk ramah lingkungan sesuai anggaran.
                </p>

                {/* Interactive topic switcher for preview */}
                <div className="mt-7">
                  <p className="text-xs font-medium text-[#C3D4C7]">
                    Lihat contoh topik konsultasi:
                  </p>
                  <div
                    role="tablist"
                    aria-label="Contoh topik konsultasi AI"
                    className="mt-3 flex flex-wrap gap-2"
                  >
                    {CONSULTATION_SCENARIOS.map((scenario) => {
                      const isActive = scenario.id === activeScenario.id;
                      return (
                        <button
                          key={scenario.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveScenarioId(scenario.id)}
                          className={`whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                            isActive
                              ? 'border-[#FAF8F3] bg-[#FAF8F3] text-[#1F2C24]'
                              : 'border-[#446150] bg-[#2D4537] text-[#E6EEE8] hover:border-[#7B9A87]'
                          }`}
                        >
                          {scenario.topicLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={CHATBOT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#FAF8F3] px-6 py-3.5 text-sm font-semibold text-[#1F2C24] transition-colors duration-150 hover:bg-[#EDE7DA]"
                >
                  <span>Mulai Konsultasi Gratis 1-on-1</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <span className="text-xs text-[#C3D4C7]">
                  Terbuka di tab baru · Tanpa perlu daftar akun
                </span>
              </div>
            </div>

            {/* Right: Embedded interactive AI Chatbot preview card */}
            <div className="flex flex-col lg:col-span-6">
              <div
                role="tabpanel"
                aria-label={`Pratinjau percakapan topik ${activeScenario.topicLabel}`}
                className="flex h-full flex-col justify-between rounded-2xl border border-[#3B5546] bg-[#FAF8F3] p-5 text-[#1F2C24] sm:p-6"
              >
                {/* Preview header */}
                <div className="flex items-center justify-between gap-4 border-b border-[#E7E1D3] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E1EAE3] text-[#2C4636]">
                      <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1F2C24]">
                        Asisten Zero Waste JejakHijau
                      </p>
                      <p className="text-xs text-[#5E6D63]">
                        Pratinjau sesi konsultasi · Topik: {activeScenario.topicLabel}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Conversation preview bubbles */}
                <div className="my-5 space-y-4">
                  <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-[#3A5A46] px-4 py-3 text-sm leading-relaxed text-white">
                    {activeScenario.userQuestion}
                  </div>

                  <div className="max-w-[92%] space-y-3 rounded-2xl rounded-tl-sm border border-[#E7E1D3] bg-white px-4 py-3.5 text-sm leading-relaxed text-[#1F2C24]">
                    <p>{activeScenario.assistantReply}</p>
                    <p className="border-t border-[#EFECE4] pt-2.5 text-xs leading-relaxed text-[#5E6D63]">
                      <span className="font-semibold text-[#3A5A46]">Saran lanjutan: </span>
                      {activeScenario.actionTip}
                    </p>
                  </div>
                </div>

                {/* Interactive footer CTA inside preview */}
                <div className="flex items-center justify-between gap-3 border-t border-[#E7E1D3] pt-4">
                  <span className="text-xs text-[#5E6D63]">
                    Lanjutkan tanya jawab sesuai kondisimu
                  </span>
                  <a
                    href={CHATBOT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#3A5A46] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#2C4636]"
                  >
                    <span>Buka Chat</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
