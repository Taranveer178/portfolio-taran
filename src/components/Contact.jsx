import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Check, Mail, Phone, MapPin } from 'lucide-react';
import SectionEyebrow from './SectionEyebrow';

const Contact = () => {
  const [selectedTopic, setSelectedTopic] = useState('Web Application');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const topics = [
    'Web Application',
    'Frontend / React',
    'Backend / Laravel',
    'General Inquiry',
  ];

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, topic: selectedTopic }),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || 'Unable to send your message. Please try again.');
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Unable to send your message. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        
        {/* 1. Bold Matte Crimson Agency Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-brand-red text-white p-8 sm:p-12 lg:p-16 mb-16"
        >
          {/* Subtle Architectural Grid Lines */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <span className="inline-block text-xs font-mono font-bold uppercase tracking-widest bg-brand-dark text-white px-3 py-1 rounded-[4px]">
              Start a Conversation
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.08]">
                Have an idea or technical project in mind?
              </h2>
              <p className="text-sm sm:text-base text-red-100 max-w-lg leading-relaxed">
                Whether you want to discuss web architecture, collaborate on a build, or connect directly—drop a note below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="mailto:staranveer178@gmail.com"
                className="inline-flex items-center gap-2.5 h-12 px-6 rounded-full bg-brand-dark hover:bg-zinc-900 text-white text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4 text-brand-red" />
                <span>staranveer178@gmail.com</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* 2. Agency Inquiry Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column (5 cols): Direct Studio Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-3">
              <SectionEyebrow number="05" label="Direct Channels" accent />
              <h3 className="text-2xl font-extrabold text-brand-dark tracking-tight">
                Reach out directly.
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Prefer direct communication over forms? Use any of the channels below.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="mailto:staranveer178@gmail.com"
                className="flex items-center justify-between p-4 rounded-xl bg-white border border-zinc-200/90 hover:border-brand-red transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-lg bg-brand-red/10 text-brand-red flex items-center justify-center group-hover:bg-brand-red group-hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-[11px] font-mono uppercase text-brand-muted block">
                      Email Address
                    </span>
                    <span className="text-sm font-bold text-brand-dark">
                      staranveer178@gmail.com
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-brand-red transition-colors" />
              </a>

              <a
                href="tel:+916283945840"
                className="flex items-center justify-between p-4 rounded-xl bg-white border border-zinc-200/90 hover:border-brand-red transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-lg bg-brand-red/10 text-brand-red flex items-center justify-center group-hover:bg-brand-red group-hover:text-white transition-colors">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-[11px] font-mono uppercase text-brand-muted block">
                      Phone / WhatsApp
                    </span>
                    <span className="text-sm font-bold text-brand-dark">
                      +91 6283945840
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-brand-red transition-colors" />
              </a>

              <div className="flex items-center gap-3.5 p-4 rounded-xl bg-brand-card/70 border border-zinc-300/60">
                <span className="w-10 h-10 rounded-lg bg-brand-dark text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <span className="text-[11px] font-mono uppercase text-brand-muted block">
                    Base Location
                  </span>
                  <span className="text-sm font-bold text-brand-dark">
                    Mohali, Punjab, India
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column (7 cols): Interactive Agency Brief Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 bg-white border border-zinc-200/90 rounded-2xl p-6 sm:p-10"
          >
            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-brand-red text-white flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-extrabold text-brand-dark">
                  Inquiry Received
                </h3>
                <p className="text-sm text-brand-muted max-w-sm mx-auto leading-relaxed">
                  Thanks for reaching out about <span className="font-semibold text-brand-dark">{selectedTopic}</span>. I’ll get back to you shortly.
                </p>
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="h-11 px-6 rounded-full border border-zinc-300 hover:border-brand-red text-xs font-bold uppercase tracking-wider text-brand-dark hover:text-brand-red transition-colors cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" aria-busy={isSubmitting}>
                <div className="space-y-2.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-brand-dark block">
                    Topic
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {topics.map((topic) => {
                      const isSelected = selectedTopic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setSelectedTopic(topic)}
                          className={`h-9 px-3.5 rounded-[5px] text-xs font-semibold border transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-brand-red border-brand-red text-white'
                              : 'bg-brand-surface border-zinc-200 text-brand-dark hover:border-zinc-400'
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-bold text-brand-dark block">
                      Full Name <span className="text-brand-red">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full h-12 px-4 rounded-lg bg-brand-surface border border-zinc-200 focus:border-brand-red focus:bg-white focus:outline-none text-sm text-brand-dark placeholder:text-zinc-400 transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-bold text-brand-dark block">
                      Email Address <span className="text-brand-red">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@domain.com"
                      className="w-full h-12 px-4 rounded-lg bg-brand-surface border border-zinc-200 focus:border-brand-red focus:bg-white focus:outline-none text-sm text-brand-dark placeholder:text-zinc-400 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-bold text-brand-dark block">
                    Message <span className="text-brand-red">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me a bit about what you're building or looking to discuss..."
                    className="w-full p-4 rounded-lg bg-brand-surface border border-zinc-200 focus:border-brand-red focus:bg-white focus:outline-none text-sm text-brand-dark placeholder:text-zinc-400 transition-colors resize-none"
                  />
                </div>

                <div className="pt-2">
                  {submitError && (
                    <p role="alert" className="mb-4 text-sm text-brand-red">
                      {submitError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 h-13 px-9 rounded-full bg-brand-red hover:bg-brand-redHover disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-bold tracking-wide transition-colors duration-200 cursor-pointer group"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Contact;