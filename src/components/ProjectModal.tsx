import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { PortfolioProject } from '../data/siteContent';
import EditorialPlate from './EditorialPlate';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  totalCount: number;
  currentPosition: number;
}

export default function ProjectModal({
  project,
  onClose,
  onNavigate,
  totalCount,
  currentPosition,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate('next');
      if (e.key === 'ArrowRight') onNavigate('prev');
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/80 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-[28px] border border-[#E5E7EB] my-auto max-h-[92vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB]">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#52525B]">
            <span className="font-bold text-[#FD853A] tabular-nums">پروژه {project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن جزئیات نمونه‌کار"
            className="inline-flex items-center justify-center w-10 h-10 text-[#171717] bg-[#F2F4F7] hover:bg-[#171717] hover:text-white rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-10 space-y-8">
          <div className="space-y-3">
            <h2
              id="project-modal-title"
              className="text-2xl sm:text-4xl font-black text-[#171717] leading-snug"
            >
              {project.title}
            </h2>
            <p className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-3xl">
              {project.subtitle}
            </p>
          </div>

          <figure className="space-y-2.5">
            <div className="rounded-3xl overflow-hidden border border-[#E5E7EB]">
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
                priority
              />
            </div>
            <figcaption className="text-xs sm:text-sm text-[#71717A]">
              {project.figureCaption}
            </figcaption>
          </figure>

          {/* Project Dossier */}
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-[#E5E7EB]">
            <div>
              <dt className="text-xs text-[#71717A] mb-1">کارفرما</dt>
              <dd className="text-sm font-semibold text-[#171717]">{project.client}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#71717A] mb-1">نقش و مسئولیت</dt>
              <dd className="text-sm font-semibold text-[#171717]">{project.role}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#71717A] mb-1">ابزارها و فناوری‌ها</dt>
              <dd className="text-sm text-[#171717] font-mono text-[13px]" dir="ltr">
                {project.tools.join(' · ')}
              </dd>
            </div>
          </dl>

          {/* Metrics Grid */}
          <section aria-label="دستاوردهای کمی پروژه">
            <h3 className="text-xl font-extrabold text-[#171717] mb-4">
              دستاوردها و نتایج قابل اندازه‌گیری
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="p-5 rounded-2xl bg-[#F2F4F7] border border-[#E5E7EB]"
                >
                  <div className="text-3xl font-black text-[#FD853A] tabular-nums">
                    {metric.value}
                  </div>
                  <div className="mt-1.5 text-sm font-bold text-[#171717]">{metric.label}</div>
                  <div className="mt-1 text-xs text-[#52525B] leading-relaxed">{metric.context}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
            <div className="space-y-3">
              <h3 className="text-xl font-extrabold text-[#171717]">مسئله و چالش پروژه</h3>
              <p className="text-[15px] text-[#52525B] leading-8">{project.challenge}</p>
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-extrabold text-[#171717]">رویکرد و راهکار اجرایی</h3>
              <p className="text-[15px] text-[#52525B] leading-8">{project.solution}</p>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="pt-6 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('prev')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#171717] bg-[#F2F4F7] hover:bg-[#E5E7EB] transition-colors rounded-full whitespace-nowrap"
              >
                <ArrowRight className="w-4 h-4" />
                <span>پروژه قبلی</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('next')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#171717] bg-[#F2F4F7] hover:bg-[#E5E7EB] transition-colors rounded-full whitespace-nowrap"
              >
                <span>پروژه بعدی</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs text-[#71717A] tabular-nums">
                پرونده {currentPosition} از {totalCount}
              </span>
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white bg-[#FD853A] hover:bg-[#EA6F22] transition-colors rounded-full whitespace-nowrap"
              >
                سفارش پروژه مشابه
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
