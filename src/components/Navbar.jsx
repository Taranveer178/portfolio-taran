import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Skills', href: '#skills' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full pt-5 px-4 sm:px-8">
      <nav className="max-w-6xl mx-auto bg-white/95 backdrop-blur-xs border border-zinc-200/90 rounded-full px-3 sm:px-4 py-2 flex items-center justify-between">
        
        <a href="#" className="inline-flex items-center gap-2.5 pl-1 shrink-0 group">
          <img
            src="/assets/taranveer-favicon.webp"
            alt=""
            className="w-9 h-9 rounded-full object-cover shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="text-lg font-extrabold tracking-tight text-brand-dark">
            Taranveer
          </span>
        </a>

        {/* Desktop Links + Red CTA Pill */}
        <div className="flex items-center gap-6 md:gap-8">
          <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-muted">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="hover:text-brand-dark transition-colors duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/assets/Taranveer_Resume.pdf"
            download="Taranveer_Resume.pdf"
            className="hidden sm:inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full border border-zinc-300 hover:border-brand-red text-brand-dark text-sm font-semibold transition-colors duration-200 shrink-0"
          >
            <Download className="w-4 h-4" />
            <span className="hidden md:inline">Download CV</span>
            <span className="md:hidden">CV</span>
          </a>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center h-10 px-5 rounded-full bg-brand-red hover:bg-brand-redHover text-white text-sm font-semibold transition-colors duration-200 shrink-0"
          >
            Get in Touch
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="md:hidden w-9 h-9 rounded-full bg-brand-surface border border-zinc-200 text-brand-dark flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Pill */}
      {mobileOpen && (
        <div className="md:hidden max-w-6xl mx-auto mt-2 bg-white border border-zinc-200 rounded-2xl p-4 space-y-3">
          <ul className="space-y-2 text-sm font-semibold text-brand-dark">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-brand-surface transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/assets/Taranveer_Resume.pdf"
            download="Taranveer_Resume.pdf"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center w-full h-10 rounded-full border border-zinc-300 text-brand-dark text-sm font-semibold"
          >
            Download CV
          </a>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center w-full h-10 rounded-full bg-brand-red text-white text-sm font-semibold"
          >
            Get in Touch
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;