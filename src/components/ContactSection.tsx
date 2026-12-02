import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { Reveal } from './Reveal';

const SERVICE_OPTIONS = [
  'طراحی سایت',
  'اپلیکیشن موبایل',
  'سئو و بهینه‌سازی',
  'دیجیتال مارکتینگ',
  'مشاوره جامع رشد',
];

const EMAIL_ADDRESS = 'hello@amirhosseinrahmati.ir';

interface ContactSectionProps {
  preselectedService?: string;
}

export default function ContactSection({ preselectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setService(preselectedService);
      setSubmitted(false);
    }
  }, [preselectedService]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactInfo.trim() || !message.trim()) {
      setError('لطفاً نام، راه ارتباطی و شرح کوتاه نیاز یا پروژه خود را وارد کنید.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setContactInfo('');
    setService(SERVICE_OPTIONS[0]);
    setMessage('');
    setSubmitted(false);
    setError('');
  };

  return (
    <section id="contact" className="py-20 sm:py-28 scroll-mt-24">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        {/* Centered Headline matching the iconic orange-highlight portfolio CTA style */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
            <h2 className="text-3xl sm:text-5xl font-black text-[#171717] leading-tight">
              ایده یا پروژه‌ای در ذهن دارید؟{' '}
              <span className="text-[#FD853A]">بیایید گفتگو کنیم</span>
            </h2>
            <p className="text-sm sm:text-base text-[#52525B] leading-8">
              مشخصات پروژه خود در حوزه طراحی سایت، اپلیکیشن موبایل، سئو یا دیجیتال مارکتینگ را ارسال
              کنید تا در کمتر از ۲۴ ساعت کاری با شما تماس بگیرم.
            </p>

            {/* Direct Email Copy Capsule */}
            <div className="pt-2 flex justify-center">
              <div className="inline-flex flex-wrap items-center justify-center gap-3 p-2 pr-5 rounded-full bg-[#F2F4F7] border border-[#E5E7EB]">
                <span className="inline-flex items-center gap-2 text-sm text-[#171717]">
                  <Mail className="w-4 h-4 text-[#FD853A]" />
                  <span className="font-mono text-xs sm:text-sm" dir="ltr">
                    {EMAIL_ADDRESS}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#171717] hover:bg-[#FD853A] rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  {emailCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>کپی شد</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>کپی ایمیل</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Modern Rounded Consultation Card */}
        <Reveal delay={0.1}>
          <div className="max-w-3xl mx-auto bg-[#F2F4F7] border border-[#E5E7EB] rounded-[32px] p-6 sm:p-10">
          {submitted ? (
            <div className="py-10 text-center space-y-5">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#FD853A] text-white flex items-center justify-center">
                <Check className="w-7 h-7" />
              </div>
              <div className="space-y-2 max-w-md mx-auto">
                <h3 className="text-2xl font-black text-[#171717]">
                  درخواست شما با موفقیت ثبت شد
                </h3>
                <p className="text-sm text-[#52525B] leading-7">
                  سپاس از پیام شما، <strong className="text-[#171717]">{name}</strong> عزیز.
                  درخواست شما در بخش «{service}» ثبت شد و امیرحسین رحمتی به زودی از طریق{' '}
                  <span className="font-semibold text-[#171717]">{contactInfo}</span> پاسخ خواهد
                  داد.
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-[#171717] hover:bg-[#FD853A] rounded-full transition-colors"
                >
                  ارسال پیام جدید
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-[#171717]">
                    نام و نام خانوادگی
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثلاً: آرش رضایی"
                    className="w-full px-4 py-3.5 text-sm bg-white border border-[#E5E7EB] text-[#171717] placeholder:text-[#71717A] rounded-2xl focus:border-[#FD853A] transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-info" className="block text-sm font-semibold text-[#171717]">
                    شماره تماس یا ایمیل
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="مثلاً: 0912... یا name@domain.ir"
                    className="w-full px-4 py-3.5 text-sm bg-white border border-[#E5E7EB] text-[#171717] placeholder:text-[#71717A] rounded-2xl focus:border-[#FD853A] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                <span className="block text-sm font-semibold text-[#171717]">حوزه همکاری</span>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_OPTIONS.map((option) => {
                    const active = service === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setService(option)}
                        className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full border transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#FD853A] text-white border-[#FD853A]'
                            : 'bg-white text-[#52525B] border-[#E5E7EB] hover:border-[#171717] hover:text-[#171717]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-[#171717]"
                >
                  شرح کوتاه پروژه یا پیام شما
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="اهداف کسب‌وکار، زمان‌بندی یا آدرس سایت فعلی خود را بنویسید..."
                  className="w-full px-4 py-3.5 text-sm bg-white border border-[#E5E7EB] text-[#171717] placeholder:text-[#71717A] rounded-2xl focus:border-[#FD853A] transition-colors leading-7 resize-y"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] px-4 py-3 rounded-2xl"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="text-xs text-[#71717A]">
                  پاسخ‌گویی سریع · تهران و همکاری دورکاری
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#FD853A] hover:bg-[#EA6F22] rounded-full transition-colors whitespace-nowrap shadow-md shadow-[#FD853A]/20"
                >
                  <span>ارسال درخواست مشاوره</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
