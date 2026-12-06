import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionEyebrow from './SectionEyebrow';

const About = () => {
  const experience = [
    {
      role: 'Jr. Web Developer',
      company: 'Binary Data Pvt. Ltd.',
      period: 'Sep 2025 — Present',
      active: true,
      summary:
        'Developing scalable websites and full-stack web applications using PHP OOP, Laravel, MySQL, React, and modern CMS platforms.',
    },
    {
      role: 'PHP Developer Intern',
      company: 'Inimist Technology',
      period: 'Apr 2024 — Jun 2024',
      active: false,
      summary:
        'Built dynamic backend modules, relational MySQL databases, and responsive interfaces using Core PHP, JavaScript, and Bootstrap.',
    },
  ];

  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-4 sm:px-8 py-28 border-t border-zinc-200"
    >
      {/* Top Row: Clean Editorial Heading with New Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mb-16 space-y-5"
      >
        <SectionEyebrow number="02" label="About & Experience" />

        <h2 className="text-3xl sm:text-5xl font-extrabold text-brand-dark tracking-tight leading-[1.12]">
          Engineering clean, reliable web products.
        </h2>
      </motion.div>

      {/* Two-Column Spaced Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Column (5 cols): Single Matte Image + Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="bg-brand-card p-3 rounded-2xl border border-zinc-300/70">
            <div className="overflow-hidden rounded-xl aspect-[4/4.2] bg-zinc-200">
              <img
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80"
                alt="Workspace"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between text-sm border-b border-zinc-200 pb-4">
            <div>
              <p className="font-bold text-brand-dark">B.Tech in Computer Science</p>
              <p className="text-brand-muted text-xs mt-0.5">
                Chandigarh Group of Colleges, Mohali
              </p>
            </div>
            <span className="text-xs font-semibold text-brand-muted">Education</span>
          </div>
        </motion.div>

        {/* Right Column (7 cols): Concise Bio + Clean Experience List */}
        <motion.div
          id="experience"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-7 space-y-12"
        >
          <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
            I’m <span className="text-brand-dark font-semibold">Taranveer Singh</span>, a full-stack web developer based in Mohali. I focus on turning complex ideas into fast, maintainable web applications—combining structured PHP and Laravel backends with clean React frontends.
          </p>

          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                Work History
              </span>
              <a
                href="https://www.linkedin.com/in/taranveer-singh-2445871b6/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-dark hover:text-brand-red transition-colors"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="space-y-8">
              {experience.map((item) => (
                <div key={item.company} className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-extrabold text-brand-dark flex items-center gap-2.5">
                      {item.role}
                      {item.active && (
                        <span className="w-2 h-2 rounded-full bg-brand-red" title="Current Role" />
                      )}
                    </h3>
                    <span className="text-xs font-medium text-brand-muted">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-brand-dark/80">
                    {item.company}
                  </p>

                  <p className="text-sm text-brand-muted leading-relaxed pt-1">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;