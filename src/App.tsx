import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUp,
  ArrowUpLeft,
  Bookmark,
  BookmarkCheck,
  Search,
  Star,
} from 'lucide-react';
import Navbar from './components/Navbar';
import EditorialPlate from './components/EditorialPlate';
import ProjectModal from './components/ProjectModal';
import TutorialReaderModal from './components/TutorialReaderModal';
import SkillsProcessSection from './components/SkillsProcessSection';
import PackagesFaqSection from './components/PackagesFaqSection';
import ContactSection from './components/ContactSection';
import { Reveal, ScrollProgressBar, StaggerGrid, StaggerItem } from './components/Reveal';
import {
  CAREER_TIMELINE,
  CATEGORY_LABELS,
  CLIENT_TESTIMONIALS,
  DISCIPLINES,
  HERO_IMAGE,
  HERO_METRICS,
  PORTFOLIO_PROJECTS,
  TUTORIAL_ARTICLES,
  TUTORIAL_CATEGORY_LABELS,
  type CategoryKey,
  type PortfolioProject,
  type TutorialArticle,
} from './data/siteContent';

const BOOKMARKS_STORAGE_KEY = 'amirhossein_saved_tutorials_v1';

const PORTFOLIO_CATEGORIES: CategoryKey[] = ['all', 'web', 'mobile', 'seo', 'marketing'];
const TUTORIAL_CATEGORIES: CategoryKey[] = ['all', 'web', 'mobile', 'seo', 'marketing'];

const SERVICE_CARD_IMAGES: Record<Exclude<CategoryKey, 'all'>, string> = {
  web: '/src/assets/images/portfolio_web_architecture_1796199329836.jpg',
  mobile: '/src/assets/images/portfolio_mobile_fintech_1796199330232.jpg',
  seo: '/src/assets/images/portfolio_seo_analytics_1796199331542.jpg',
  marketing: '/src/assets/images/portfolio_marketing_campaign_1796199333224.jpg',
};

const HERO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function App() {
  const prefersReduced = useReducedMotion();
  const [activeSection, setActiveSection] = useState<string>('top');
  const [portfolioFilter, setPortfolioFilter] = useState<CategoryKey>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const [tutorialFilter, setTutorialFilter] = useState<CategoryKey>('all');
  const [tutorialQuery, setTutorialQuery] = useState<string>('');
  const [showSavedOnly, setShowSavedOnly] = useState<boolean>(false);
  const [activeTutorialId, setActiveTutorialId] = useState<string | null>(null);
  const [heroImgError, setHeroImgError] = useState<boolean>(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  const [savedTutorials, setSavedTutorials] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(savedTutorials));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedTutorials]);

  // Track active navigation section on scroll
  useEffect(() => {
    const sectionIds = ['top', 'services', 'about', 'portfolio', 'tutorials', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filteredProjects = useMemo(() => {
    if (portfolioFilter === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.category === portfolioFilter);
  }, [portfolioFilter]);

  const selectedProject: PortfolioProject | null = useMemo(() => {
    if (!selectedProjectId) return null;
    return PORTFOLIO_PROJECTS.find((p) => p.id === selectedProjectId) ?? null;
  }, [selectedProjectId]);

  const selectedProjectIndex = useMemo(() => {
    if (!selectedProjectId) return -1;
    return filteredProjects.findIndex((p) => p.id === selectedProjectId);
  }, [filteredProjects, selectedProjectId]);

  const handleNavigateProject = (direction: 'prev' | 'next') => {
    const list = filteredProjects.length > 0 ? filteredProjects : PORTFOLIO_PROJECTS;
    const currentIdx = list.findIndex((p) => p.id === selectedProjectId);
    if (currentIdx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (currentIdx + 1) % list.length
        : (currentIdx - 1 + list.length) % list.length;
    setSelectedProjectId(list[nextIdx].id);
  };

  const filteredTutorials = useMemo(() => {
    const q = tutorialQuery.trim().toLowerCase();
    return TUTORIAL_ARTICLES.filter((article) => {
      if (showSavedOnly && !savedTutorials.includes(article.id)) return false;
      if (tutorialFilter !== 'all' && article.category !== tutorialFilter) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [tutorialFilter, tutorialQuery, showSavedOnly, savedTutorials]);

  const activeTutorial: TutorialArticle | null = useMemo(() => {
    if (!activeTutorialId) return null;
    return TUTORIAL_ARTICLES.find((a) => a.id === activeTutorialId) ?? null;
  }, [activeTutorialId]);

  const toggleBookmark = (id: string) => {
    setSavedTutorials((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectServiceFilter = (category: Exclude<CategoryKey, 'all'>) => {
    setPortfolioFilter(category);
    const portfolioEl = document.getElementById('portfolio');
    if (portfolioEl) {
      portfolioEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPackageService = (serviceOption: string) => {
    setPreselectedService(serviceOption);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#171717] overflow-x-clip">
      <ScrollProgressBar />
      <Navbar activeSection={activeSection} />

      <main className="flex-1">
        {/* ============================================================
            HERO SECTION: Centered White Canvas + Orange Semicircle Arch
           ============================================================ */}
        <section id="top" className="relative pt-10 sm:pt-14 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#FEB273]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-28 -right-24 w-72 h-72 rounded-full bg-[#FD853A]/10 blur-3xl"
          />

          <div className="max-w-[1160px] mx-auto px-5 sm:px-8 relative z-10">
            {/* Greeting Pill + Hand-drawn Orange Spark Strokes */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: HERO_EASE }}
              className="flex justify-center"
            >
              <div className="relative inline-flex items-center justify-center px-7 py-1.5 rounded-full border border-[#171717] bg-white text-sm sm:text-base font-semibold text-[#171717]">
                <span>سلام!</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 32 32"
                  className="w-7 h-7 text-[#FD853A] absolute -top-4 -left-5"
                  fill="none"
                >
                  <path
                    d="M18 24L25 14M10 18L13 7M22 27L30 24"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </motion.div>

            {/* Bold Centered Hero Headline */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: HERO_EASE }}
              className="text-center mt-5 sm:mt-6 max-w-4xl mx-auto"
            >
              <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-black text-[#171717] leading-[1.22] tracking-tight">
                من <span className="text-[#FD853A]">امیرحسینم</span>،
                <span className="block mt-1 sm:mt-2">
                  طراح سایت، اپلیکیشن و استراتژیست رشد
                </span>
              </h1>
            </motion.div>

            {/* 3-Column Balanced Hero Stage */}
            <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
              {/* Right Column: Intro Quote Card */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.18, ease: HERO_EASE }}
                className="lg:col-span-3 order-2 lg:order-1 pb-6 lg:pb-16"
              >
                <div className="relative rounded-[24px] border border-[#171717]/20 bg-[#FAFAFA] p-5 sm:p-6 shadow-xs">
                  <span
                    aria-hidden="true"
                    className="block text-3xl font-black text-[#171717] leading-none mb-2"
                  >
                    ❝
                  </span>
                  <p className="text-sm text-[#3F3F46] leading-7 font-medium">
                    طراحی وبسایت، اپلیکیشن موبایل، سئو و دیجیتال مارکتینگ با تمرکز بر زیبایی بصری،
                    سرعت بالا و رشد واقعی کسب‌وکارها.
                  </p>
                </div>
              </motion.div>

              {/* Center Column: Warm Orange Semicircle + Arched Portrait + Floating Frosted CTA */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.14, ease: HERO_EASE }}
                className="lg:col-span-6 order-1 lg:order-2 relative flex flex-col items-center justify-end pt-4"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 44 44"
                  className="hidden sm:block w-10 h-10 text-[#FD853A] absolute top-6 left-4 lg:left-2"
                  fill="none"
                >
                  <path
                    d="M36 10L16 18M38 22L22 27M32 34L20 36"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </svg>

                <div className="relative w-full max-w-[470px] flex flex-col items-center justify-end">
                  <div
                    aria-hidden="true"
                    className="w-[310px] sm:w-[440px] h-[165px] sm:h-[225px] rounded-t-full bg-gradient-to-b from-[#FEB273] via-[#FD944D] to-[#FD853A]"
                  />

                  <div className="absolute bottom-0 w-[250px] sm:w-[330px] h-[270px] sm:h-[340px] rounded-t-[170px] overflow-hidden border-t-[5px] border-x-[5px] border-white shadow-2xl bg-[#1D1D1D]">
                    {!heroImgError ? (
                      <img
                        src={HERO_IMAGE}
                        alt="امیرحسین رحمتی — طراح وب و اپلیکیشن، متخصص سئو و دیجیتال مارکتینگ"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white">
                        <span className="text-2xl font-black text-[#FD853A]">امیرحسین رحمتی</span>
                        <span className="text-xs text-white/75 mt-2">
                          طراحی سایت · موبایل · سئو · دیجیتال مارکتینگ
                        </span>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                    />
                  </div>

                  {/* Signature Floating Frosted Glass Dual CTA Capsule */}
                  <div className="absolute bottom-5 z-20 inline-flex items-center gap-1.5 p-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/45 shadow-xl">
                    <a
                      href="#portfolio"
                      className="inline-flex items-center gap-1.5 px-5 sm:px-6 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#FD853A] hover:bg-[#EA6F22] rounded-full transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>نمونه‌کارها</span>
                      <ArrowUpLeft className="w-4 h-4" />
                    </a>
                    <a
                      href="#contact"
                      className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/15 rounded-full transition-colors whitespace-nowrap shrink-0"
                    >
                      سفارش طراحی
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Left Column: 5 Orange Stars + Years of Experience */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.22, ease: HERO_EASE }}
                className="lg:col-span-3 order-3 flex flex-col items-center lg:items-end justify-center pb-8 lg:pb-20 text-center lg:text-left"
              >
                <div
                  className="flex items-center gap-1 text-[#FD853A] mb-2"
                  aria-label="امتیاز ۵ از ۵ رضایت کارفرمایان"
                >
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-5 h-5 fill-[#FD853A] text-[#FD853A]" />
                  ))}
                </div>
                <div className="text-4xl sm:text-[2.75rem] font-black text-[#171717] leading-none tabular-nums">
                  ۸ سال
                </div>
                <div className="mt-1.5 text-sm font-medium text-[#52525B]">تجربه تخصصی</div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============================================================
            DARK ROUNDED "خدمات من" SECTION
           ============================================================ */}
        <section id="services" className="scroll-mt-24 px-2 sm:px-4">
          <div className="max-w-[1380px] mx-auto dark-surface-sheen rounded-[36px] sm:rounded-[48px] text-white py-16 sm:py-24 px-5 sm:px-10 lg:px-14 shadow-2xl">
            <div className="max-w-[1160px] mx-auto space-y-12 sm:space-y-14">
              <Reveal>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
                    خدمات <span className="text-[#FD853A]">من</span>
                  </h2>
                  <p className="text-sm sm:text-base text-white/75 leading-7 max-w-md">
                    اجرای صفر تا صد پروژه‌های طراحی سایت، اپلیکیشن موبایل، سئو و کمپین‌های دیجیتال
                    مارکتینگ با رعایت اصول بصری، سرعت فنی و جذب مخاطب هدف.
                  </p>
                </div>
              </Reveal>

              <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {DISCIPLINES.map((service) => (
                  <StaggerItem key={service.key} className="h-full">
                    <div
                      onClick={() => handleSelectServiceFilter(service.key)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectServiceFilter(service.key);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`مشاهده نمونه‌کارهای ${service.title}`}
                      className="h-full group relative cursor-pointer rounded-[28px] bg-white/[0.06] border border-white/15 hover:border-[#FD853A]/70 backdrop-blur-sm transition-all flex flex-col justify-between overflow-hidden"
                    >
                      <div className="px-6 pt-6 pb-5 border-b border-white/15">
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#FEB273] transition-colors">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-xs text-white/65 leading-6 line-clamp-2">
                          {service.description}
                        </p>
                      </div>

                      <div className="relative pt-7 px-4 pb-4 mt-auto">
                        <div
                          aria-hidden="true"
                          className="mx-6 h-3 rounded-t-2xl bg-white/15 transition-transform duration-300 group-hover:-translate-y-1"
                        />
                        <div
                          aria-hidden="true"
                          className="mx-3 h-3 rounded-t-2xl bg-white/30 transition-transform duration-300 group-hover:-translate-y-0.5"
                        />
                        <div className="relative aspect-[4/3] rounded-[22px] overflow-hidden bg-[#262626] border border-white/15">
                          <img
                            src={SERVICE_CARD_IMAGES[service.key]}
                            alt={service.title}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                          />
                        </div>

                        <div className="absolute bottom-2 left-2 z-10 w-14 h-14 rounded-full bg-[#1D2939] group-hover:bg-[#FD853A] text-white border-[5px] border-[#171717] flex items-center justify-center transition-colors shadow-lg">
                          <ArrowUpLeft className="w-6 h-6 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 2: ABOUT ME & WORK EXPERIENCE TIMELINE
           ============================================================ */}
        <section id="about" className="py-20 sm:py-28 scroll-mt-24">
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-20">
            <div className="space-y-14">
              <Reveal>
                <div className="text-center max-w-2xl mx-auto space-y-3">
                  <h2 className="text-3xl sm:text-5xl font-black text-[#171717]">
                    مسیر تجربه <span className="text-[#FD853A]">حرفه‌ای من</span>
                  </h2>
                  <p className="text-sm sm:text-base text-[#52525B] leading-7">
                    ترکیب سال‌ها تجربه اجرایی در طراحی محصول دیجیتال، سئو تکنیکال و کمپین‌های رشد
                  </p>
                </div>
              </Reveal>

              <StaggerGrid className="space-y-8 md:space-y-0" stagger={0.1}>
                {CAREER_TIMELINE.map((item, idx) => {
                  const isOrangeNode = idx % 2 === 0;
                  const isLast = idx === CAREER_TIMELINE.length - 1;
                  return (
                    <StaggerItem key={item.period}>
                      <div className="grid grid-cols-1 md:grid-cols-[1fr_72px_1fr] gap-4 md:gap-0 items-start">
                        <div className="md:pl-8 md:text-right md:pb-12">
                          <h3 className="text-xl sm:text-2xl font-extrabold text-[#171717]">
                            {item.organization}
                          </h3>
                          <div className="mt-1.5 text-sm font-medium text-[#71717A] tabular-nums">
                            {item.period}
                          </div>
                        </div>

                        <div className="hidden md:flex flex-col items-center self-stretch">
                          <div className="w-9 h-9 rounded-full border-2 border-dashed border-[#171717]/40 flex items-center justify-center bg-white shrink-0">
                            <span
                              className={`w-5 h-5 rounded-full ${
                                isOrangeNode ? 'bg-[#FD853A]' : 'bg-[#171717]'
                              }`}
                            />
                          </div>
                          {!isLast && (
                            <div className="w-px flex-1 border-r-2 border-dashed border-[#171717]/25 my-1" />
                          )}
                        </div>

                        <div className="md:pr-8 md:pb-12 pb-6 border-b border-[#E5E7EB] md:border-b-0">
                          <h4 className="text-lg sm:text-xl font-extrabold text-[#171717]">
                            {item.role}
                          </h4>
                          <p className="mt-2 text-sm sm:text-[15px] text-[#52525B] leading-7">
                            {item.summary}
                          </p>
                        </div>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerGrid>
            </div>

            {/* "Why Work With Me / About Amirhossein" Soft Rounded Panel */}
            <Reveal>
              <div className="rounded-[36px] bg-[#F2F4F7] border border-[#E5E7EB] p-7 sm:p-12 lg:p-14">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  <div className="lg:col-span-6 space-y-5">
                    <h3 className="text-3xl sm:text-4xl font-black text-[#171717] leading-snug">
                      چرا همکاری با <span className="text-[#FD853A]">امیرحسین رحمتی</span>؟
                    </h3>
                    <p className="text-[15px] text-[#3F3F46] leading-8">
                      من در هر پروژه هر دو دنیای «زیبایی‌شناسی رابط کاربری» و «مهندسی رشد و سئو» را
                      کنار هم می‌آورم. نتیجه این رویکرد، وبسایت‌ها و اپلیکیشن‌هایی است که نه‌تنها در
                      نگاه اول اعتماد مخاطب را جلب می‌کنند، بلکه در گوگل رتبه می‌گیرند و نرخ تبدیل
                      فروش را به شکل ملموس بالا می‌برند.
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <a
                        href="#contact"
                        className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-bold text-[#171717] border-2 border-[#171717] hover:bg-[#171717] hover:text-white rounded-full transition-colors whitespace-nowrap"
                      >
                        شروع همکاری و مشاوره
                      </a>
                      <a
                        href="#tutorials"
                        className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#FD853A] hover:text-[#EA6F22] transition-colors whitespace-nowrap"
                      >
                        <span>مشاهده آموزش‌های رایگان</span>
                        <ArrowUpLeft className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <StaggerGrid className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5" stagger={0.07}>
                    {HERO_METRICS.map((metric) => (
                      <StaggerItem key={metric.label}>
                        <div className="h-full p-5 sm:p-6 rounded-[24px] bg-white border border-[#E5E7EB]">
                          <div className="text-3xl sm:text-4xl font-black text-[#FD853A] tabular-nums">
                            {metric.value}
                          </div>
                          <div className="mt-1.5 text-sm font-bold text-[#171717]">
                            {metric.label}
                          </div>
                          <p className="mt-1 text-xs text-[#52525B] leading-relaxed">
                            {metric.detail}
                          </p>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGrid>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============================================================
            NEW SECTIONS: SKILLS TOOLKIT + 4-STEP WORK PROCESS
           ============================================================ */}
        <SkillsProcessSection />

        {/* ============================================================
            SECTION 3: PORTFOLIO SHOWCASE (All 8 Filterable Projects)
           ============================================================ */}
        <section id="portfolio" className="py-16 sm:py-24 scroll-mt-24">
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-10">
            <Reveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="space-y-3 max-w-xl">
                  <h2 className="text-3xl sm:text-5xl font-black text-[#171717] leading-tight">
                    نگاهی به <span className="text-[#FD853A]">نمونه‌کارهای من</span>
                  </h2>
                  <p className="text-sm sm:text-base text-[#52525B] leading-7">
                    گزیده‌ای از پروژه‌های طراحی سایت، اپلیکیشن موبایل، سئو و دیجیتال مارکتینگ با
                    نتایج قابل اندازه‌گیری.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="فیلتر نمونه‌کارها"
                  className="flex flex-wrap items-center gap-2"
                >
                  {PORTFOLIO_CATEGORIES.map((cat) => {
                    const isActive = portfolioFilter === cat;
                    const count =
                      cat === 'all'
                        ? PORTFOLIO_PROJECTS.length
                        : PORTFOLIO_PROJECTS.filter((p) => p.category === cat).length;

                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setPortfolioFilter(cat)}
                        className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                          isActive
                            ? 'bg-[#FD853A] text-white shadow-sm'
                            : 'bg-[#F2F4F7] text-[#52525B] hover:bg-[#171717] hover:text-white'
                        }`}
                      >
                        {CATEGORY_LABELS[cat]} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <StaggerGrid
              key={portfolioFilter}
              className="grid grid-cols-1 md:grid-cols-2 gap-7"
              stagger={0.07}
            >
              {filteredProjects.map((project) => (
                <StaggerItem key={project.id} className="h-full">
                  <article
                    onClick={() => setSelectedProjectId(project.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProjectId(project.id);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`مشاهده پرونده ${project.title}`}
                    className="h-full group cursor-pointer rounded-[28px] bg-white border border-[#E5E7EB] hover:border-[#FD853A] transition-all overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-xl hover:shadow-black/5"
                  >
                    <div>
                      <div className="relative overflow-hidden">
                        <EditorialPlate
                          image={project.image}
                          alt={project.imageAlt}
                          title={project.title}
                          index={project.index}
                          categoryLabel={project.categoryLabel}
                          plateTheme={project.plateTheme}
                          plateHighlight={project.plateHighlight}
                          plateSublabel={project.plateSublabel}
                          aspectClass="aspect-[16/10]"
                        />

                        <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full bg-[#171717] group-hover:bg-[#FD853A] text-white flex items-center justify-center transition-colors shadow-lg">
                          <ArrowUpLeft className="w-5 h-5" />
                        </div>
                      </div>

                      <div className="p-6 sm:p-7 space-y-3">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#71717A]">
                          <span className="font-bold text-[#FD853A]">{project.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.client}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{project.year}</span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-extrabold text-[#171717] group-hover:text-[#FD853A] transition-colors leading-snug">
                          {project.title}
                        </h3>

                        <p className="text-sm text-[#52525B] leading-7">{project.summary}</p>
                      </div>
                    </div>

                    <div className="px-6 sm:px-7 py-4 border-t border-[#E5E7EB] bg-[#F8F9FA] flex items-center justify-between gap-4">
                      <div className="text-xs sm:text-sm">
                        <span className="text-lg font-black text-[#FD853A] tabular-nums ml-2">
                          {project.metrics[0].value}
                        </span>
                        <span className="text-[#52525B] font-medium">
                          {project.metrics[0].label}
                        </span>
                      </div>

                      <span className="text-xs font-bold text-[#171717] group-hover:text-[#FD853A] transition-colors whitespace-nowrap shrink-0">
                        مشاهده جزئیات
                      </span>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* ============================================================
            ORANGE DISCIPLINE RIBBON + DARK ROUNDED TESTIMONIALS
           ============================================================ */}
        <Reveal y={14}>
          <div className="py-4 bg-[#FD853A] text-white overflow-hidden">
            <div className="max-w-[1280px] mx-auto px-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm sm:text-base font-extrabold tracking-tight">
              <span>طراحی سایت</span>
              <span aria-hidden="true" className="text-[#171717]">✦</span>
              <span>اپلیکیشن موبایل</span>
              <span aria-hidden="true" className="text-[#171717]">✦</span>
              <span>سئو و بهینه‌سازی</span>
              <span aria-hidden="true" className="text-[#171717]">✦</span>
              <span>دیجیتال مارکتینگ</span>
              <span aria-hidden="true" className="text-[#171717]">✦</span>
              <span>طراحی تجربه کاربری</span>
            </div>
          </div>
        </Reveal>

        <section className="py-12 sm:py-16 px-2 sm:px-4">
          <div className="max-w-[1380px] mx-auto dark-surface-sheen rounded-[36px] sm:rounded-[48px] text-white py-16 sm:py-20 px-5 sm:px-10 lg:px-14">
            <div className="max-w-[1160px] mx-auto space-y-12">
              <Reveal>
                <div className="text-center max-w-2xl mx-auto space-y-3">
                  <h2 className="text-3xl sm:text-5xl font-black leading-tight">
                    دیدگاه کارفرمایان درباره <span className="text-[#FD853A]">نتایج همکاری</span>
                  </h2>
                  <p className="text-sm sm:text-base text-white/70 leading-7">
                    تجربه مدیران محصول و کارفرمایانی که در پروژه‌های طراحی، سئو و بازاریابی همراه
                    بوده‌ایم
                  </p>
                </div>
              </Reveal>

              <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {CLIENT_TESTIMONIALS.map((item) => (
                  <StaggerItem key={item.author} className="h-full">
                    <figure className="h-full rounded-[28px] bg-white/[0.06] border border-white/15 p-6 sm:p-7 flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 text-[#FD853A]">
                            {[...Array(5)].map((_, idx) => (
                              <Star key={idx} className="w-4 h-4 fill-[#FD853A] text-[#FD853A]" />
                            ))}
                          </div>
                          <span
                            aria-hidden="true"
                            className="text-3xl font-black text-white/20 leading-none"
                          >
                            ❝
                          </span>
                        </div>

                        <blockquote className="text-sm sm:text-[15px] text-white/90 leading-8">
                          «{item.quote}»
                        </blockquote>
                      </div>

                      <figcaption className="pt-4 border-t border-white/10 space-y-1.5">
                        <div className="text-sm font-bold text-white">{item.author}</div>
                        <div className="text-xs text-white/60">
                          {item.role} · {item.company}
                        </div>
                        <div className="text-xs font-semibold text-[#FEB273] pt-1">
                          {item.outcome}
                        </div>
                      </figcaption>
                    </figure>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 4: BLOG & TUTORIALS (6 Complete Guides)
           ============================================================ */}
        <section id="tutorials" className="py-16 sm:py-24 scroll-mt-24">
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-10">
            <Reveal>
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="space-y-3 max-w-xl">
                    <h2 className="text-3xl sm:text-5xl font-black text-[#171717] leading-tight">
                      از وبلاگ و <span className="text-[#FD853A]">آموزش‌های من</span>
                    </h2>
                    <p className="text-sm sm:text-base text-[#52525B] leading-7">
                      ۶ آموزش جامع و کاربردی برگرفته از تجربه واقعی در طراحی سایت، اپلیکیشن
                      موبایل، سئو و دیجیتال مارکتینگ.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <div className="relative">
                      <Search className="w-4 h-4 text-[#71717A] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="search"
                        value={tutorialQuery}
                        onChange={(e) => setTutorialQuery(e.target.value)}
                        placeholder="جستجو در آموزش‌ها..."
                        aria-label="جستجو در آموزش‌ها"
                        className="w-56 sm:w-64 pr-10 pl-4 py-2.5 text-sm bg-[#F2F4F7] border border-[#E5E7EB] text-[#171717] placeholder:text-[#71717A] rounded-full focus:bg-white focus:border-[#FD853A] transition-colors"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowSavedOnly((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                        showSavedOnly
                          ? 'bg-[#171717] text-white'
                          : 'bg-[#F2F4F7] text-[#52525B] hover:text-[#171717]'
                      }`}
                    >
                      {showSavedOnly ? (
                        <BookmarkCheck className="w-4 h-4 text-[#FD853A]" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                      <span>ذخیره‌شده‌ها ({savedTutorials.length})</span>
                    </button>
                  </div>
                </div>

                <div
                  role="tablist"
                  aria-label="فیلتر موضوعات آموزشی"
                  className="flex flex-wrap items-center gap-2"
                >
                  {TUTORIAL_CATEGORIES.map((cat) => {
                    const isActive = tutorialFilter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setTutorialFilter(cat)}
                        className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-[#FD853A] text-white'
                            : 'bg-[#F2F4F7] text-[#52525B] hover:bg-[#171717] hover:text-white'
                        }`}
                      >
                        {TUTORIAL_CATEGORY_LABELS[cat]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {filteredTutorials.length === 0 ? (
              <Reveal>
                <div className="py-16 text-center rounded-[28px] bg-[#F2F4F7] border border-[#E5E7EB] px-6 space-y-4">
                  <p className="text-2xl font-extrabold text-[#171717]">
                    آموزشی با این مشخصات یافت نشد
                  </p>
                  <p className="text-sm text-[#52525B]">
                    {showSavedOnly
                      ? 'هنوز هیچ آموزشی را در فهرست مطالعه خود ذخیره نکرده‌اید.'
                      : 'عبارت جستجو یا دسته‌بندی انتخاب‌شده را تغییر دهید.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setTutorialFilter('all');
                      setTutorialQuery('');
                      setShowSavedOnly(false);
                    }}
                    className="px-6 py-2.5 text-sm font-semibold text-white bg-[#FD853A] hover:bg-[#EA6F22] rounded-full transition-colors"
                  >
                    نمایش همه آموزش‌ها
                  </button>
                </div>
              </Reveal>
            ) : (
              <StaggerGrid
                key={`${tutorialFilter}-${showSavedOnly}-${tutorialQuery}`}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
                stagger={0.07}
              >
                {filteredTutorials.map((article) => {
                  const isSaved = savedTutorials.includes(article.id);
                  const thumbImage = article.coverImage ?? SERVICE_CARD_IMAGES[article.category];

                  return (
                    <StaggerItem key={article.id} className="h-full">
                      <article className="h-full group rounded-[28px] bg-white border border-[#E5E7EB] hover:border-[#FD853A] transition-all overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-xl hover:shadow-black/5">
                        <div>
                          <div
                            onClick={() => setActiveTutorialId(article.id)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setActiveTutorialId(article.id);
                              }
                            }}
                            aria-label={`مطالعه آموزش ${article.title}`}
                            className="relative aspect-[16/10] overflow-hidden bg-[#1D1D1D] cursor-pointer"
                          >
                            <img
                              src={thumbImage}
                              alt={article.coverAlt ?? article.title}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute bottom-3.5 left-3.5 w-11 h-11 rounded-full bg-[#171717] group-hover:bg-[#FD853A] text-white flex items-center justify-center transition-colors shadow-lg">
                              <ArrowUpLeft className="w-5 h-5" />
                            </div>
                          </div>

                          <div className="p-6 space-y-3">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#71717A]">
                                <span className="font-bold text-[#FD853A]">
                                  {article.categoryLabel}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{article.readTime}</span>
                              </div>

                              <button
                                type="button"
                                onClick={() => toggleBookmark(article.id)}
                                aria-label={
                                  isSaved ? 'حذف از ذخیره‌شده‌ها' : 'ذخیره در فهرست مطالعه'
                                }
                                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#F2F4F7] hover:bg-[#171717] hover:text-white text-[#52525B] transition-colors shrink-0"
                              >
                                {isSaved ? (
                                  <BookmarkCheck className="w-4 h-4 text-[#FD853A]" />
                                ) : (
                                  <Bookmark className="w-4 h-4" />
                                )}
                              </button>
                            </div>

                            <h3 className="text-lg sm:text-xl font-extrabold text-[#171717] leading-snug">
                              <button
                                type="button"
                                onClick={() => setActiveTutorialId(article.id)}
                                className="text-right hover:text-[#FD853A] transition-colors"
                              >
                                {article.title}
                              </button>
                            </h3>

                            <p className="text-sm text-[#52525B] leading-7 line-clamp-3">
                              {article.excerpt}
                            </p>
                          </div>
                        </div>

                        <div className="px-6 py-4 border-t border-[#E5E7EB] bg-[#F8F9FA] flex items-center justify-between gap-4 text-xs">
                          <span className="text-[#71717A]">{article.date}</span>
                          <button
                            type="button"
                            onClick={() => setActiveTutorialId(article.id)}
                            className="inline-flex items-center gap-1 font-bold text-[#171717] hover:text-[#FD853A] transition-colors whitespace-nowrap"
                          >
                            <span>مطالعه کامل</span>
                            <ArrowUpLeft className="w-4 h-4" />
                          </button>
                        </div>
                      </article>
                    </StaggerItem>
                  );
                })}
              </StaggerGrid>
            )}
          </div>
        </section>

        {/* ============================================================
            NEW SECTIONS: COLLABORATION PACKAGES + INTERACTIVE FAQ
           ============================================================ */}
        <PackagesFaqSection onSelectPackageService={handleSelectPackageService} />

        {/* ============================================================
            SECTION 5: CONTACT & CONSULTATION
           ============================================================ */}
        <ContactSection preselectedService={preselectedService} />
      </main>

      {/* ============================================================
          DARK ROUNDED FOOTER
         ============================================================ */}
      <Reveal y={20}>
        <footer className="px-2 sm:px-4">
          <div className="max-w-[1380px] mx-auto bg-[#171717] text-white rounded-t-[36px] sm:rounded-t-[48px] px-6 sm:px-12 pt-14 pb-10">
            <div className="max-w-[1160px] mx-auto">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-white/15">
                <div className="space-y-3">
                  <a href="#top" className="inline-flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#FD853A] text-white flex items-center justify-center font-black text-base">
                      ار
                    </span>
                    <span className="text-xl sm:text-2xl font-black text-white">
                      امیرحسین رحمتی
                    </span>
                  </a>
                  <p className="text-sm text-white/65 max-w-md leading-7">
                    طراحی سایت، اپلیکیشن موبایل، سئو و دیجیتال مارکتینگ با تمرکز بر تجربه کاربری
                    مدرن و رشد واقعی کسب‌وکارها.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#FD853A] hover:bg-[#EA6F22] rounded-full transition-colors whitespace-nowrap"
                  >
                    <span>شروع همکاری</span>
                    <ArrowUpLeft className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-white/10">
                <nav
                  aria-label="لینک‌های فوتر"
                  className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/75"
                >
                  <a href="#top" className="hover:text-[#FD853A] transition-colors whitespace-nowrap">
                    صفحه اصلی
                  </a>
                  <a
                    href="#services"
                    className="hover:text-[#FD853A] transition-colors whitespace-nowrap"
                  >
                    خدمات من
                  </a>
                  <a
                    href="#skills"
                    className="hover:text-[#FD853A] transition-colors whitespace-nowrap"
                  >
                    مهارت‌ها
                  </a>
                  <a
                    href="#process"
                    className="hover:text-[#FD853A] transition-colors whitespace-nowrap"
                  >
                    فرآیند اجرا
                  </a>
                  <a
                    href="#portfolio"
                    className="hover:text-[#FD853A] transition-colors whitespace-nowrap"
                  >
                    نمونه‌کارها
                  </a>
                  <a
                    href="#tutorials"
                    className="hover:text-[#FD853A] transition-colors whitespace-nowrap"
                  >
                    آموزش‌ها
                  </a>
                  <a
                    href="#faq"
                    className="hover:text-[#FD853A] transition-colors whitespace-nowrap"
                  >
                    پرسش‌های متداول
                  </a>
                  <a
                    href="#contact"
                    className="hover:text-[#FD853A] transition-colors whitespace-nowrap"
                  >
                    تماس با من
                  </a>
                </nav>

                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white/80 hover:text-[#FD853A] transition-colors whitespace-nowrap"
                >
                  <span>بازگشت به بالا</span>
                  <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <ArrowUp className="w-4 h-4" />
                  </span>
                </button>
              </div>

              <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-white/50">
                <p>© ۱۴۰۵ امیرحسین رحمتی — تمامی حقوق محفوظ است.</p>
                <p>تهران · طراحی سایت، اپلیکیشن موبایل، سئو و دیجیتال مارکتینگ</p>
              </div>
            </div>
          </div>
        </footer>
      </Reveal>

      {/* Interactive Lightbox & Reader Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onNavigate={handleNavigateProject}
        totalCount={filteredProjects.length > 0 ? filteredProjects.length : PORTFOLIO_PROJECTS.length}
        currentPosition={selectedProjectIndex >= 0 ? selectedProjectIndex + 1 : 1}
      />

      <TutorialReaderModal
        article={activeTutorial}
        isBookmarked={activeTutorial ? savedTutorials.includes(activeTutorial.id) : false}
        onToggleBookmark={toggleBookmark}
        onClose={() => setActiveTutorialId(null)}
      />
    </div>
  );
}
