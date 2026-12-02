import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

const RIGHT_LINKS = [
  { href: '#top', label: 'صفحه اصلی', id: 'top' },
  { href: '#services', label: 'خدمات', id: 'services' },
  { href: '#tutorials', label: 'آموزش‌ها', id: 'tutorials' },
];

const LEFT_LINKS = [
  { href: '#portfolio', label: 'نمونه‌کارها', id: 'portfolio' },
  { href: '#about', label: 'درباره من', id: 'about' },
  { href: '#contact', label: 'تماس با من', id: 'contact' },
];

const ALL_LINKS = [...RIGHT_LINKS, ...LEFT_LINKS];

export default function Navbar({ activeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderLink = (link: { href: string; label: string; id: string }) => {
    const isActive = activeSection === link.id;
    return (
      <a
        key={link.id}
        href={link.href}
        className={`px-4 lg:px-5 py-2.5 text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 ${
          isActive
            ? 'bg-[#FD853A] text-white font-semibold'
            : 'text-white/85 hover:text-white hover:bg-white/10'
        }`}
      >
        {link.label}
      </a>
    );
  };

  return (
    <header className="sticky top-3 sm:top-4 z-40 px-4 sm:px-6">
      <div className="max-w-[1160px] mx-auto bg-[#171717] text-white rounded-full px-3 sm:px-3.5 py-2 shadow-xl shadow-black/10 border border-white/10">
        <div className="flex items-center justify-between gap-4">
          {/* Desktop Right Nav Links */}
          <nav aria-label="ناوبری بخش اول" className="hidden lg:flex items-center gap-1">
            {RIGHT_LINKS.map(renderLink)}
          </nav>

          {/* Center Brand Emblem (Right on Mobile) */}
          <a
            href="#top"
            className="flex items-center gap-2.5 px-2 py-1 group whitespace-nowrap shrink-0"
          >
            <span className="w-9 h-9 rounded-full bg-[#FD853A] text-white flex items-center justify-center font-black text-sm tracking-tight shadow-sm group-hover:scale-105 transition-transform">
              ار
            </span>
            <span className="font-extrabold text-sm sm:text-[15px] text-white tracking-tight">
              امیرحسین رحمتی
            </span>
          </a>

          {/* Desktop Left Nav Links */}
          <nav aria-label="ناوبری بخش دوم" className="hidden lg:flex items-center gap-1">
            {LEFT_LINKS.map(renderLink)}
          </nav>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <a
              href="#contact"
              className="px-4 py-2 text-xs font-semibold bg-[#FD853A] hover:bg-[#EA6F22] text-white rounded-full transition-colors whitespace-nowrap"
            >
              سفارش پروژه
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-white hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden max-w-[1160px] mx-auto mt-2.5 bg-[#171717] text-white rounded-3xl p-4 shadow-2xl border border-white/10">
          <nav aria-label="منوی موبایل" className="grid grid-cols-2 gap-2">
            {ALL_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 text-sm font-medium rounded-2xl text-center transition-colors ${
                    isActive
                      ? 'bg-[#FD853A] text-white font-semibold'
                      : 'bg-white/[0.06] text-white/90 hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
