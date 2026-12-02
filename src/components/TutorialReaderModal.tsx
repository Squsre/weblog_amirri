import { useEffect, useRef, useState } from 'react';
import { Bookmark, BookmarkCheck, Check, Copy, X } from 'lucide-react';
import type { TutorialArticle } from '../data/siteContent';

interface TutorialReaderModalProps {
  article: TutorialArticle | null;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onClose: () => void;
}

export default function TutorialReaderModal({
  article,
  isBookmarked,
  onToggleBookmark,
  onClose,
}: TutorialReaderModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [readProgress, setReadProgress] = useState(0);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  useEffect(() => {
    if (!article) return;

    setReadProgress(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setReadProgress(100);
      return;
    }
    setReadProgress(Math.min(100, Math.round((el.scrollTop / maxScroll) * 100)));
  };

  const handleCopyCode = async (sectionId: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCodeId(sectionId);
      setTimeout(() => setCopiedCodeId(null), 2000);
    } catch {
      setCopiedCodeId(null);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = scrollContainerRef.current?.querySelector(`#tutorial-sec-${sectionId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/80 backdrop-blur-xs p-0 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-reader-title"
      onClick={onClose}
    >
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="relative w-full max-w-4xl h-full sm:h-auto sm:max-h-[92vh] bg-white sm:rounded-[28px] border border-[#E5E7EB] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Reading Header + Smooth Orange Reading Progress */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB]">
          <div className="px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#52525B] truncate">
              <span className="font-semibold text-[#FD853A]">{article.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden sm:inline tabular-nums">{readProgress}٪ مطالعه شده</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onToggleBookmark(article.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap ${
                  isBookmarked
                    ? 'bg-[#FD853A] text-white'
                    : 'bg-[#F2F4F7] text-[#171717] hover:bg-[#E5E7EB]'
                }`}
              >
                {isBookmarked ? (
                  <>
                    <BookmarkCheck className="w-3.5 h-3.5" />
                    <span>ذخیره شد</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>ذخیره آموزش</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="بستن مقاله"
                className="inline-flex items-center justify-center w-9 h-9 text-[#171717] bg-[#F2F4F7] hover:bg-[#171717] hover:text-white rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Reading Depth Progress Bar */}
          <div className="h-[3px] w-full bg-[#F2F4F7]">
            <div
              className="h-full bg-[#FD853A] transition-transform duration-150 origin-right"
              style={{ transform: `scaleX(${readProgress / 100})` }}
            />
          </div>
        </div>

        {/* Long-Form Article Body */}
        <article className="px-5 sm:px-10 py-8 sm:py-12">
          <header className="max-w-2xl mx-auto text-right space-y-5 pb-8 border-b border-[#E5E7EB]">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#71717A]">
              <span className="font-bold text-[#FD853A]">آموزش شماره {article.index}</span>
              <span aria-hidden="true">·</span>
              <span>{article.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>سطح: {article.level}</span>
              <span aria-hidden="true">·</span>
              <span>{article.date}</span>
            </div>

            <h1
              id="tutorial-reader-title"
              className="text-3xl sm:text-4xl font-black text-[#171717] leading-snug"
            >
              {article.title}
            </h1>

            <p className="text-base sm:text-lg text-[#52525B] leading-8">{article.excerpt}</p>

            <div className="text-xs sm:text-sm text-[#71717A] pt-1">
              نگارش: <strong className="font-semibold text-[#171717]">امیرحسین رحمتی</strong>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>
          </header>

          {article.coverImage && (
            <figure className="max-w-3xl mx-auto my-8">
              <div className="rounded-3xl overflow-hidden border border-[#E5E7EB]">
                <img
                  src={article.coverImage}
                  alt={article.coverAlt ?? article.title}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>
            </figure>
          )}

          {/* Reading Layout + Margin Index */}
          <div className="max-w-3xl mx-auto mt-8 grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-10 items-start">
            <div className="space-y-10 max-w-2xl">
              {/* Key Takeaways */}
              <div className="p-6 rounded-2xl bg-[#F2F4F7] border border-[#E5E7EB]">
                <h2 className="text-lg font-extrabold text-[#171717] mb-3">
                  خلاصه نکات کلیدی این آموزش
                </h2>
                <ul className="space-y-2.5 text-sm text-[#27272A] leading-7">
                  {article.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-[#FD853A] font-black shrink-0 mt-0.5 tabular-nums">
                        {idx + 1}.
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sections */}
              {article.sections.map((sec) => (
                <section
                  key={sec.id}
                  id={`tutorial-sec-${sec.id}`}
                  className="space-y-4 scroll-mt-24"
                >
                  <h2 className="text-2xl font-extrabold text-[#171717] leading-snug">
                    {sec.heading}
                  </h2>

                  {sec.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx} className="text-[15.5px] text-[#3F3F46] leading-[1.95]">
                      {paragraph}
                    </p>
                  ))}

                  {sec.checklist && (
                    <div className="mt-5 p-5 rounded-2xl bg-white border border-[#E5E7EB] space-y-2.5">
                      <div className="text-xs font-bold text-[#FD853A]">
                        چک‌لیست اجرایی این بخش
                      </div>
                      <ul className="space-y-2 text-sm text-[#27272A] leading-7">
                        {sec.checklist.map((item, cIdx) => (
                          <li key={cIdx} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="text-[#FD853A] font-bold shrink-0 mt-0.5"
                            >
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {sec.codeSnippet && (
                    <div className="mt-5 rounded-2xl bg-[#171717] text-white overflow-hidden">
                      <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-white/10 text-xs text-white/75">
                        <span>{sec.codeSnippet.caption}</span>
                        <button
                          type="button"
                          onClick={() => handleCopyCode(sec.id, sec.codeSnippet!.code)}
                          className="inline-flex items-center gap-1.5 text-xs text-[#FEB273] hover:text-white transition-colors whitespace-nowrap shrink-0"
                        >
                          {copiedCodeId === sec.id ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>کپی شد</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>کپی کد</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre
                        dir="ltr"
                        className="p-5 text-xs sm:text-[13px] font-mono leading-relaxed overflow-x-auto text-left"
                      >
                        <code>{sec.codeSnippet.code}</code>
                      </pre>
                    </div>
                  )}
                </section>
              ))}

              {/* Closing CTA */}
              <div className="pt-8 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-[#52525B]">
                  پرسشی درباره پیاده‌سازی این آموزش در پروژه خود دارید؟
                </p>
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white bg-[#FD853A] hover:bg-[#EA6F22] rounded-full transition-colors whitespace-nowrap"
                >
                  ارسال پرسش به امیرحسین
                </a>
              </div>
            </div>

            {/* Sticky Table of Contents */}
            <aside className="hidden lg:block sticky top-24 space-y-4 pt-1">
              <div className="text-xs font-bold text-[#171717] pb-2.5 border-b border-[#E5E7EB]">
                فهرست مطالب این آموزش
              </div>
              <nav aria-label="فهرست بخش‌های مقاله" className="flex flex-col gap-3">
                {article.sections.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className="text-right text-xs text-[#52525B] hover:text-[#FD853A] leading-relaxed transition-colors"
                  >
                    {sec.heading}
                  </button>
                ))}
              </nav>
            </aside>
          </div>
        </article>
      </div>
    </div>
  );
}
