import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpLeft, Check, ChevronDown } from 'lucide-react';
import { COLLABORATION_PACKAGES, FAQ_ITEMS } from '../data/siteContent';
import { Reveal, StaggerGrid, StaggerItem } from './Reveal';

interface PackagesFaqSectionProps {
  onSelectPackageService: (serviceOption: string) => void;
}

export default function PackagesFaqSection({
  onSelectPackageService,
}: PackagesFaqSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* ============================================================
          NEW SECTION: COLLABORATION MODELS / ENGAGEMENT PACKAGES
         ============================================================ */}
      <section id="packages" className="py-16 sm:py-24 scroll-mt-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-12">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="text-3xl sm:text-5xl font-black text-[#171717] leading-tight">
                مسیرهای <span className="text-[#FD853A]">همکاری با من</span>
              </h2>
              <p className="text-sm sm:text-base text-[#52525B] leading-7">
                بسته به مرحله رشد کسب‌وکار شما، می‌توانید همکاری پروژه‌ای یا مشاوره مستمر ماهانه را
                انتخاب کنید.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {COLLABORATION_PACKAGES.map((pkg) => {
              const isHighlighted = Boolean(pkg.highlighted);
              return (
                <StaggerItem key={pkg.id} className="h-full">
                  <div
                    className={`h-full rounded-[32px] p-7 sm:p-8 flex flex-col justify-between space-y-8 border transition-all ${
                      isHighlighted
                        ? 'dark-surface-sheen text-white border-[#FD853A]/60 shadow-2xl shadow-black/15'
                        : 'bg-[#F2F4F7] text-[#171717] border-[#E5E7EB] hover:border-[#FD853A]'
                    }`}
                  >
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span
                          className={`font-bold ${
                            isHighlighted ? 'text-[#FD853A]' : 'text-[#71717A]'
                          }`}
                        >
                          {isHighlighted ? 'محبوب‌ترین مسیر همکاری' : 'بسته تخصصی'}
                        </span>
                        <span
                          className={`tabular-nums ${
                            isHighlighted ? 'text-white/70' : 'text-[#52525B]'
                          }`}
                        >
                          {pkg.timeframe}
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        <h3 className="text-2xl font-black leading-snug">{pkg.title}</h3>
                        <p
                          className={`text-sm leading-7 ${
                            isHighlighted ? 'text-white/75' : 'text-[#52525B]'
                          }`}
                        >
                          {pkg.tagline}
                        </p>
                      </div>

                      <ul
                        className={`space-y-3 pt-5 border-t text-sm ${
                          isHighlighted
                            ? 'border-white/15 text-white/90'
                            : 'border-[#E5E7EB] text-[#27272A]'
                        }`}
                      >
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 leading-6">
                            <Check className="w-4 h-4 text-[#FD853A] shrink-0 mt-1" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectPackageService(pkg.serviceOption)}
                      className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold rounded-full transition-colors whitespace-nowrap ${
                        isHighlighted
                          ? 'bg-[#FD853A] hover:bg-[#EA6F22] text-white'
                          : 'bg-[#171717] hover:bg-[#FD853A] text-white'
                      }`}
                    >
                      <span>{pkg.ctaLabel}</span>
                      <ArrowUpLeft className="w-4 h-4" />
                    </button>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* ============================================================
          NEW SECTION: INTERACTIVE FAQ ACCORDION
         ============================================================ */}
      <section id="faq" className="py-16 sm:py-24 bg-[#F2F4F7]/65 border-y border-[#E5E7EB] scroll-mt-24">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8 space-y-10">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="text-3xl sm:text-5xl font-black text-[#171717] leading-tight">
                پرسش‌های <span className="text-[#FD853A]">متداول</span>
              </h2>
              <p className="text-sm sm:text-base text-[#52525B] leading-7">
                پاسخ به رایج‌ترین سوالاتی که کارفرمایان و همراهان وبلاگ پیش از شروع همکاری یا مطالعه
                آموزش‌ها می‌پرسند.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="space-y-3.5" stagger={0.05}>
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <StaggerItem key={item.id}>
                  <div
                    className={`rounded-[24px] bg-white border transition-colors overflow-hidden ${
                      isOpen ? 'border-[#FD853A]' : 'border-[#E5E7EB] hover:border-[#171717]/30'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(item.id)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-right"
                    >
                      <div className="space-y-1">
                        <span className="block text-xs font-semibold text-[#FD853A]">
                          {item.category}
                        </span>
                        <span className="block text-base sm:text-lg font-extrabold text-[#171717]">
                          {item.question}
                        </span>
                      </div>

                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#FD853A] text-white'
                            : 'bg-[#F2F4F7] text-[#171717]'
                        }`}
                      >
                        <ChevronDown
                          className={`w-5 h-5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pt-1 text-sm sm:text-[15px] text-[#52525B] leading-8 border-t border-[#F2F4F7]">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
