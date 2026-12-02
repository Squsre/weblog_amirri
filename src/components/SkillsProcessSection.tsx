import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SKILL_GROUPS, WORK_PROCESS, type CategoryKey } from '../data/siteContent';
import { Reveal, StaggerGrid, StaggerItem } from './Reveal';

type SkillTabKey = Exclude<CategoryKey, 'all'>;

export default function SkillsProcessSection() {
  const [activeSkillTab, setActiveSkillTab] = useState<SkillTabKey>('web');
  const prefersReduced = useReducedMotion();

  const currentGroup =
    SKILL_GROUPS.find((group) => group.id === activeSkillTab) ?? SKILL_GROUPS[0];

  return (
    <>
      {/* ============================================================
          NEW SECTION: SKILLS & TECH TOOLKIT (Interactive + Animated Bars)
         ============================================================ */}
      <section id="skills" className="py-16 sm:py-24 scroll-mt-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <h2 className="text-3xl sm:text-5xl font-black text-[#171717] leading-tight">
                  مهارت‌ها و <span className="text-[#FD853A]">جعبه‌ابزار تخصصی</span>
                </h2>
                <p className="text-sm sm:text-base text-[#52525B] leading-7">
                  تسلط هم‌زمان بر ابزارهای طراحی، مهندسی فرانت‌اند، سئو تکنیکال و تحلیل بازاریابی
                  برای اجرای بی‌وقفه پروژه‌ها.
                </p>
              </div>

              {/* Interactive Skill Domain Tabs */}
              <div
                role="tablist"
                aria-label="فیلتر مهارت‌ها"
                className="flex flex-wrap items-center gap-2"
              >
                {SKILL_GROUPS.map((group) => {
                  const isActive = activeSkillTab === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSkillTab(group.id)}
                      className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#FD853A] text-white shadow-sm'
                          : 'bg-[#F2F4F7] text-[#52525B] hover:bg-[#171717] hover:text-white'
                      }`}
                    >
                      {group.id === 'web'
                        ? 'طراحی سایت'
                        : group.id === 'mobile'
                          ? 'اپلیکیشن موبایل'
                          : group.id === 'seo'
                            ? 'سئو'
                            : 'دیجیتال مارکتینگ'}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Animated Skill Detail Card */}
          <Reveal delay={0.08}>
            <div className="rounded-[32px] bg-[#F2F4F7] border border-[#E5E7EB] p-6 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Summary & Tools List */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-[#FD853A]">تخصص منتخب</span>
                    <h3 className="text-2xl sm:text-3xl font-black text-[#171717] leading-snug">
                      {currentGroup.title}
                    </h3>
                    <p className="text-sm text-[#52525B] leading-7">{currentGroup.subtitle}</p>
                  </div>

                  <div className="pt-4 border-t border-[#E5E7EB] space-y-2.5">
                    <div className="text-xs font-bold text-[#71717A]">
                      ابزارها و فناوری‌های اصلی در این حوزه
                    </div>
                    <p className="text-sm font-mono font-medium text-[#171717] leading-7" dir="ltr">
                      {currentGroup.tools.join(' · ')}
                    </p>
                  </div>
                </div>

                {/* Proficiency Bars */}
                <div className="lg:col-span-7 space-y-5">
                  {currentGroup.skills.map((skill, idx) => (
                    <div
                      key={`${currentGroup.id}-${skill.name}`}
                      className="p-5 rounded-2xl bg-white border border-[#E5E7EB] space-y-3"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div>
                          <div className="text-sm sm:text-base font-bold text-[#171717]">
                            {skill.name}
                          </div>
                          <div className="text-xs text-[#71717A] mt-0.5">{skill.detail}</div>
                        </div>
                        <span className="text-base font-black text-[#FD853A] tabular-nums shrink-0">
                          {skill.level}٪
                        </span>
                      </div>

                      <div className="h-2.5 w-full rounded-full bg-[#F2F4F7] overflow-hidden">
                        <motion.div
                          key={`${currentGroup.id}-${skill.name}-bar`}
                          initial={prefersReduced ? { scaleX: skill.level / 100 } : { scaleX: 0 }}
                          whileInView={{ scaleX: skill.level / 100 }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{
                            duration: 0.8,
                            delay: idx * 0.1,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="h-full w-full bg-gradient-to-l from-[#FD853A] to-[#FEB273] rounded-full origin-right"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          NEW SECTION: 4-STEP WORK PROCESS (Dark Rounded Visual Rhythm)
         ============================================================ */}
      <section id="process" className="py-10 sm:py-14 px-2 sm:px-4 scroll-mt-24">
        <div className="max-w-[1380px] mx-auto dark-surface-sheen rounded-[36px] sm:rounded-[48px] text-white py-16 sm:py-22 px-5 sm:px-10 lg:px-14">
          <div className="max-w-[1160px] mx-auto space-y-12">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-3 max-w-xl">
                  <h2 className="text-3xl sm:text-5xl font-black leading-tight">
                    فرآیند اجرای <span className="text-[#FD853A]">پروژه‌ها</span>
                  </h2>
                  <p className="text-sm sm:text-base text-white/70 leading-7">
                    از نخستین جلسه شناخت تا انتشار نهایی و پایش رشد؛ هر مرحله با خروجی شفاف و
                    زمان‌بندی دقیق پیش می‌رود.
                  </p>
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#FEB273] whitespace-nowrap">
                  ۴ گام ساختارمند · شفافیت کامل در تحویل
                </span>
              </div>
            </Reveal>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {WORK_PROCESS.map((item) => (
                <StaggerItem key={item.step} className="h-full">
                  <div className="h-full rounded-[28px] bg-white/[0.06] border border-white/15 hover:border-[#FD853A]/60 p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-colors">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-3xl font-black text-[#FD853A] tabular-nums">
                          {item.step}
                        </span>
                        <span className="text-xs text-white/60 tabular-nums">{item.duration}</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                        {item.title}
                      </h3>

                      <p className="text-sm text-white/75 leading-7">{item.description}</p>
                    </div>

                    <div className="pt-4 border-t border-white/10">
                      <div className="text-[11px] text-white/50 mb-1">خروجی این مرحله</div>
                      <div className="text-xs font-semibold text-[#FEB273]">{item.output}</div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>
    </>
  );
}
