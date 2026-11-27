import { ArrowUpRight, FileText, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ProfileAvatar } from './ProfileAvatar';

interface NavbarProps {
  onNavigate: (href: string) => void;
  onResumeClick: () => void;
  activeSection: string;
}

export function Navbar({ onNavigate, onResumeClick, activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto mx-auto max-w-5xl rounded-full apple-glass px-3 py-2 sm:px-4 flex items-center justify-between gap-3 transition-colors duration-300"
      >
        {/* Left: Monogram + Name */}
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#overview');
          }}
          className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ProfileAvatar size="sm" />
          <span className="text-sm font-medium tracking-tight text-[#F5F5F7]">
            {PORTFOLIO_DATA.profile.name}
          </span>
        </a>

        {/* Center: Smooth-scroll section links */}
        <div className="hidden md:flex items-center gap-1">
          {PORTFOLIO_DATA.navLinks
            .filter((link) => link.href !== '#highlights')
            .map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isActive
                      ? 'bg-white/12 text-[#F5F5F7]'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/6'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
        </div>

        {/* Right: Resume PDF + Contact pill */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={onResumeClick}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3.5 py-1.5 text-xs font-semibold text-black transition-all duration-200 hover:bg-white active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume PDF</span>
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#contact');
            }}
            className="inline-flex items-center gap-1 rounded-full border border-white/14 bg-white/6 px-3.5 py-1.5 text-xs font-medium text-[#F5F5F7] transition-all duration-200 hover:bg-white/12 hover:border-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Contact</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-full text-[#F5F5F7] hover:bg-white/10 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="pointer-events-auto md:hidden mx-auto mt-2 max-w-5xl rounded-3xl apple-glass p-4 space-y-2">
          <div className="grid grid-cols-2 gap-1.5">
            {PORTFOLIO_DATA.navLinks
              .filter((link) => link.href !== '#highlights')
              .map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#F5F5F7] bg-white/5 hover:bg-white/10 transition-colors"
                >
                  {link.label}
                </a>
              ))}
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onResumeClick();
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F5F5F7] px-4 py-2 text-xs font-semibold text-black"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume PDF</span>
            </button>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#contact');
              }}
              className="flex-1 inline-flex items-center justify-center gap-1 rounded-full border border-white/14 bg-white/6 px-4 py-2 text-xs font-medium text-[#F5F5F7]"
            >
              <span>Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
