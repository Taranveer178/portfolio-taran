import { motion } from 'framer-motion';
import { Code2, Server, Cloud, Layout } from 'lucide-react';
import SectionEyebrow from './SectionEyebrow';

const Skills = () => {
  const categories = [
    {
      index: '01',
      title: 'Frontend Engineering',
      description: 'Responsive, accessible, mobile-first interfaces built for speed and clean interaction.',
      icon: Code2,
      skills: ['React', 'JavaScript (ES6+)', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'Bootstrap'],
    },
    {
      index: '02',
      title: 'Backend & Databases',
      description: 'Structured server-side architectures, REST APIs, and relational/cloud data modeling.',
      icon: Server,
      skills: ['Core PHP', 'PHP OOP', 'Laravel', 'MySQL', 'Firebase / Firestore', 'Supabase'],
    },
    {
      index: '03',
      title: 'Cloud, Edge & AI',
      description: 'Low-latency serverless deployments, edge storage, and retrieval-augmented pipelines.',
      icon: Cloud,
      skills: ['Cloudflare Pages', 'Workers & D1', 'Vectorize', 'Vercel', 'Cloudinary', 'Git / GitHub'],
    },
    {
      index: '04',
      title: 'CMS & Web Platforms',
      description: 'Custom themes, storefront setups, and production site management across leading platforms.',
      icon: Layout,
      skills: ['WordPress', 'Shopify', 'Webflow', 'Framer', 'Wix', 'Squarespace'],
    },
  ];

  return (
    <section
      id="skills"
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
          <SectionEyebrow number="04" label="Technical Stack" />
          <h2 className="text-3xl sm:text-5xl font-extrabold text-brand-dark tracking-tight leading-[1.12]">
            Tools & Technologies.
          </h2>
        </div>

        <p className="text-sm sm:text-base text-brand-muted max-w-md leading-relaxed">
          A practical, production-tested stack spanning backend systems, modern frontend frameworks, and edge infrastructure.
        </p>
      </motion.div>

      {/* Architectural 2x2 Hairline Grid (No Heavy Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-zinc-300/80 bg-white/60 rounded-2xl overflow-hidden">
        {categories.map((cat, idx) => {
          const IconComponent = cat.icon;
          return (
            <motion.div
              key={cat.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="p-7 sm:p-9 border-r border-b border-zinc-300/80 flex flex-col justify-between gap-8 hover:bg-white transition-colors duration-300 group"
            >
              {/* Top Row: Index + Icon */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-brand-red">
                    /{cat.index}
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-brand-card/80 border border-zinc-300/70 flex items-center justify-center text-brand-dark group-hover:bg-brand-dark group-hover:text-white transition-colors duration-300">
                    <IconComponent className="w-4 h-4" />
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-brand-dark tracking-tight">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed mt-1.5">
                    {cat.description}
                  </p>
                </div>
              </div>

              {/* Square-ish Matte Skill Pills */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-medium text-brand-dark bg-brand-surface border border-zinc-200/90 px-2.5 py-1 rounded-[4px] group-hover:border-zinc-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;