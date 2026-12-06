import { ArrowDown, Code2, Database, Layers, Server, Cpu } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';

const Hero = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-8 pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Personalized Copy & Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 bg-white border border-zinc-200/80 px-3.5 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-brand-red"></span>
            <span className="text-xs font-semibold text-brand-muted">
              Jr. Web Developer @ Binary Data Pvt. Ltd.
            </span>
          </div>

          <p className="text-sm sm:text-base font-medium text-brand-muted tracking-wide">
            Hi, I’m Taranveer Singh
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-brand-dark leading-[1.12] tracking-tight">
            Building Scalable Web Apps & Digital Products
          </h1>

          <p className="text-base sm:text-lg text-brand-muted max-w-lg leading-relaxed">
            Full-stack web developer based in Mohali crafting fast, user-focused web applications with React, PHP, Laravel, and modern cloud ecosystems.
          </p>

          {/* CTA Buttons & Social Links */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="bg-brand-red hover:bg-brand-redHover text-white text-sm font-semibold px-7 py-3.5 rounded-full transition-colors duration-200"
            >
              View My Work
            </a>
            <a
              href="/assets/Taranveer_Resume.pdf"
              download="Taranveer_Resume.pdf"
              className="bg-transparent hover:bg-zinc-200/60 text-brand-dark border border-zinc-300 text-sm font-semibold px-7 py-3.5 rounded-full transition-colors duration-200"
            >
              Download CV
            </a>

            {/* GitHub & LinkedIn Quick Icons */}
            <div className="flex items-center gap-2 ml-1">
              <a
                href="https://github.com/Taranveer178"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-3 rounded-full bg-white border border-zinc-200 text-brand-dark hover:border-brand-red hover:text-brand-red transition-colors"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/taranveer-singh-2445871b6/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-3 rounded-full bg-white border border-zinc-200 text-brand-dark hover:border-brand-red hover:text-brand-red transition-colors"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Matte Sand Frame with Dummy Image */}
        <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
          {/* Technical Grid Accent (Top Left) */}
          <div 
            className="hidden sm:block absolute -top-6 left-4 w-32 h-32 opacity-30 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#18181B 1px, transparent 1px)',
              backgroundSize: '12px 12px'
            }}
          />

          {/* Warm Sand Square Container */}
          <div className="relative w-full max-w-md aspect-square bg-brand-card rounded-3xl p-4 sm:p-5 flex items-center justify-center border border-zinc-300/60">
            
            {/* Dummy Image Wrapper */}
            <div className="w-full h-full rounded-2xl overflow-hidden bg-zinc-200 border border-zinc-300/80">
              <img
                src="/assets/taran_hero_pic.webp"
                alt="Taranveer Singh"
                className="w-full h-full object-cover grayscale-15 contrast-105"
              />
            </div>

            {/* Floating Agency Info Card (Bottom Right Overlap) */}
            <div className="hidden sm:block absolute -right-5 -bottom-5 w-56 bg-white rounded-2xl p-4 shadow-md border border-zinc-200">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-red">
                  Full-Stack Dev
                </span>
                <span className="w-2 h-2 rounded-full bg-brand-red"></span>
              </div>
              <p className="text-xs font-bold text-brand-dark leading-snug">
                React • Laravel • PHP • Cloudflare
              </p>
              <div className="mt-2.5 pt-2 border-t border-zinc-100 flex items-center justify-between">
                <span className="text-[11px] text-brand-muted font-medium">Mohali, IN</span>
                <span className="text-[11px] font-bold text-brand-dark">taranveer.in →</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Bar: Scroll Indicator & Your Core Stack */}
      <div className="mt-16 pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-6">
        <a 
          href="#work" 
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-muted hover:text-brand-dark transition-colors"
        >
          Scroll Down <ArrowDown className="w-3.5 h-3.5 text-brand-red" />
        </a>

        {/* Muted Monochrome Stack Icons */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-zinc-400">
          <div className="flex items-center gap-2 text-sm font-semibold hover:text-zinc-700 transition-colors">
            <Code2 className="w-4 h-4" /> React
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold hover:text-zinc-700 transition-colors">
            <Layers className="w-4 h-4" /> Laravel
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold hover:text-zinc-700 transition-colors">
            <Server className="w-4 h-4" /> PHP
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold hover:text-zinc-700 transition-colors">
            <Database className="w-4 h-4" /> MySQL
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold hover:text-zinc-700 transition-colors">
            <Cpu className="w-4 h-4" /> Cloudflare
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;