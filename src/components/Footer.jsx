import { ArrowUp, ArrowUpRight, Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaInstagram } from 'react-icons/fa6';

const Footer = () => {
  const navLinks = [
    { name: 'About & Experience', href: '#about' },
    { name: 'Selected Work', href: '#work' },
    { name: 'Technical Stack', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  const projects = [
    { name: 'ShareBills', href: '#work' },
    { name: 'Glam By Anmi', href: '#work' },
  ];

  const socials = [
    {
      name: 'GitHub',
      href: 'https://github.com/Taranveer178',
      icon: FaGithub,
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/taranveer-singh-2445871b6/',
      icon: FaLinkedinIn,
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/veer.sidhu_',
      icon: FaInstagram,
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark text-white border-t-4 border-brand-red">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-16 pb-12">
        
        {/* Top Row: Brand Logo + Quick Email & Back-to-Top */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-12 border-b border-zinc-800">
          <a href="#" className="inline-flex items-center gap-3 group">
            <img
              src="/assets/taranveer-favicon.webp"
              alt=""
              className="w-9 h-9 rounded-full object-cover shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <span className="text-lg font-extrabold tracking-tight text-white">
              Taranveer
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="mailto:staranveer178@gmail.com"
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-zinc-900 border border-zinc-800 hover:border-brand-red text-xs font-semibold text-zinc-200 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-brand-red" />
              <span>staranveer178@gmail.com</span>
            </a>

            <a
              href="/assets/Taranveer_Resume.pdf"
              download="Taranveer_Resume.pdf"
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-zinc-900 border border-zinc-800 hover:border-brand-red text-xs font-semibold text-zinc-200 hover:text-white transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-brand-red" />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-brand-red hover:bg-brand-redHover text-white transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Middle Row: 3-Column Structured Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-14 border-b border-zinc-800">
          
          {/* Statement & Location (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-base font-semibold text-zinc-200 max-w-sm leading-relaxed">
              Full-stack web developer engineering reliable web products with React, PHP, Laravel, and modern cloud tools.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-brand-red"></span>
              <span>Based in Mohali, Punjab, India</span>
            </div>
          </div>


          {/* Sitemap (2 cols) */}
          <div className="lg:col-span-2 space-y-3.5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-brand-red block">
              Index
            </span>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Selected Work (2 cols) */}
          <div className="lg:col-span-2 space-y-3.5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-brand-red block">
              Builds
            </span>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              {projects.map((project) => (
                <li key={project.name}>
                  <a href={project.href} className="hover:text-white transition-colors">
                    {project.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Portfolio Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-brand-red block">
              Socials
            </span>
            <div className="flex items-center gap-2.5 pt-1">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-brand-red hover:border-brand-red text-zinc-300 hover:text-white flex items-center justify-center transition-colors duration-200"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
            <div className="pt-2">
              <a
                href="https://taranveer.in"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
              >
                <span>taranveer.in</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-brand-red" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Colophon */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Taranveer Singh. All rights reserved.</p>
          <p className="font-mono text-[11px]">React • Tailwind CSS • Vite</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;