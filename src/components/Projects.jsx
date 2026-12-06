import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, ExternalLink, Check } from 'lucide-react';
import SectionEyebrow from './SectionEyebrow';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 'sharebills',
      name: 'ShareBills',
      tagline: 'Expense Splitting Web & Android App',
      year: '2026',
      image: '/assets/sharebills.webp',
      skills: ['React', 'Tailwind CSS', 'Firebase', 'Cloudflare D1', 'Capacitor'],
      description:
        'A full-stack expense-splitting web application and Android app designed for roommates and groups. Includes equal and custom bill splitting, UPI payment tracking, QR code group invites, real-time notifications, an admin dashboard, and an integrated RAG assistant.',
      highlights: [
        'Equal & custom split calculations with instant settlement tracking',
        'QR code group invites and UPI payment status logging',
        'Cloudflare Vectorize & D1 powered RAG help assistant',
      ],
      liveUrl: 'https://sharebills.in',
    },
    {
      id: 'glam-by-anmi',
      name: 'Glam By Anmi',
      tagline: 'Hair & Nail Salon Website',
      year: '2026',
      image: '/assets/glambyanmi.webp',
      skills: ['React', 'Vite', 'Responsive Design'],
      description:
        'A responsive website for Glam By Anmi, showcasing its hair, nail, and beauty services and making it easy for clients to book appointments.',
      highlights: [
        'Showcases hair, nail, and beauty services',
        'Appointment booking calls to action',
        'Responsive salon-focused design',
      ],
      liveUrl: 'https://glambyanmi.in',
    },
  ];

  // Close modal on Escape key & lock background scroll when open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="max-w-6xl mx-auto px-4 sm:px-8 py-28 border-t border-zinc-200"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
      >
        <div className="space-y-4">
          <SectionEyebrow number="03" label="Selected Work" />
          <h2 className="text-3xl sm:text-5xl font-extrabold text-brand-dark tracking-tight leading-[1.12]">
            Featured Projects.
          </h2>
        </div>

        <p className="text-sm sm:text-base text-brand-muted max-w-md leading-relaxed">
          Full-stack web applications, real-time tools, and cloud-deployed products built from the ground up.
        </p>
      </motion.div>

      {/* 2-Column Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="group bg-white border border-zinc-200/90 rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-colors duration-300 hover:border-zinc-300"
          >
            {/* Project Image */}
            <div
              onClick={() => setSelectedProject(project)}
              className="cursor-pointer overflow-hidden rounded-xl aspect-[40/21] bg-brand-card border border-zinc-200/70 mb-5"
            >
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-full object-cover grayscale-15 group-hover:grayscale-0 group-hover:scale-103 transition-all duration-500 ease-out"
              />
            </div>

            {/* Bottom Content: Title + Square-ish Skill Pills on Left, Circular Red Arrow on Right */}
            <div className="flex items-end justify-between gap-4 pt-1">
              <div className="space-y-3">
                <div>
                  <h3 className="text-xl font-extrabold text-brand-dark tracking-tight">
                    {project.name}
                  </h3>
                  <p className="text-xs text-brand-muted mt-0.5">{project.tagline}</p>
                </div>

                {/* Square-ish Pills with Slight Border Radius */}
                <div className="flex flex-wrap gap-1.5">
                  {project.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] font-medium text-brand-dark bg-brand-surface border border-zinc-200/90 px-2.5 py-1 rounded-[4px]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Circular Red Arrow Button (-45deg anticlockwise rotation on hover) */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`View details for ${project.name}`}
                className="shrink-0 w-11 h-11 rounded-full bg-brand-red hover:bg-brand-redHover text-white flex items-center justify-center transition-colors duration-200 cursor-pointer group/btn"
              >
                <ArrowRight className="w-5 h-5 transition-transform duration-300 ease-out group-hover/btn:-rotate-45 group-hover:-rotate-45" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Project Details Modal Popup */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-brand-dark/60 backdrop-blur-[2px]"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 w-full max-w-2xl bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-xl max-h-[90vh] flex flex-col"
            >
              <div className="relative aspect-[40/21] w-full shrink-0 border-b border-zinc-200 bg-brand-card">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="w-full h-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white/95 text-brand-dark transition-colors hover:bg-brand-red hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1.5 overflow-y-auto p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-red">
                      Project Case • {selectedProject.year}
                    </span>
                    <h3 className="text-2xl font-extrabold text-brand-dark mt-1">
                      {selectedProject.name}
                    </h3>
                    <p className="text-sm font-medium text-brand-muted mt-0.5">
                      {selectedProject.tagline}
                    </p>
                  </div>
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-red px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-redHover"
                  >
                    Live Preview <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <p className="text-sm text-brand-muted leading-relaxed">
                  {selectedProject.description}
                </p>

                {/* Skills Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-medium text-brand-dark bg-brand-surface border border-zinc-200 px-2.5 py-1 rounded-[4px]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Key Highlights */}
                <div className="space-y-2.5 pt-2 border-t border-zinc-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-dark">
                    Key Highlights
                  </h4>
                  <ul className="space-y-1">
                    {selectedProject.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-brand-muted"
                      >
                        <Check className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;