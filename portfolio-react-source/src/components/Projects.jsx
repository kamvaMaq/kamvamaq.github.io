import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Code2 } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { projects, projectCategories } from '../data/content';

const AUTO_ROTATE_MS = 6000;

export default function Projects() {
  const [category, setCategory] = useState('All');
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const touchStartX = useRef(null);

  const filtered = useMemo(
    () => (category === 'All' ? projects : projects.filter((p) => p.category === category)),
    [category]
  );

  useEffect(() => {
    setIndex(0);
  }, [category]);

  useEffect(() => {
    if (paused || filtered.length <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % filtered.length);
    }, AUTO_ROTATE_MS);
    return () => clearInterval(timer);
  }, [paused, filtered.length]);

  const goTo = (i, dir) => {
    setDirection(dir);
    setIndex(((i % filtered.length) + filtered.length) % filtered.length);
  };

  const project = filtered[index];

  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 50) {
      if (delta < 0) goTo(index + 1, 1);
      else goTo(index - 1, -1);
    }
    touchStartX.current = null;
  };

  if (!project) return null;

  return (
    <section id="projects" className="py-20 px-5 sm:px-8 bg-slate-50 dark:bg-navy-900">
      <div className="max-w-6xl mx-auto">
        <p className="text-accent dark:text-accent-light text-sm font-semibold tracking-wide mb-2">FEATURED PROJECTS</p>
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-8">
          Things I&apos;ve built end to end.
        </h2>

        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter projects by category">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={category === cat}
              onClick={() => setCategory(cat)}
              className={`text-sm font-medium rounded-lg px-4 py-2 transition-colors ${
                category === cat
                  ? 'bg-accent text-white'
                  : 'bg-white dark:bg-navy-850 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:border-accent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="bg-white dark:bg-navy-850 border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={project.id}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="grid md:grid-cols-2"
              >
                <div className="relative bg-gradient-to-br from-navy-900 to-navy-700 dark:from-navy-950 dark:to-navy-800 min-h-[260px] overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  ) : (
                    <>
                      <div className="absolute inset-0 bg-grid-dark bg-grid opacity-40" />
                      <div className="relative h-full flex flex-col items-center justify-center gap-3 text-white/90">
                        <Code2 size={44} strokeWidth={1.4} className="text-accent-light" />
                        <span className="text-xs font-semibold tracking-wide uppercase text-white/70">{project.badge}</span>
                      </div>
                    </>
                  )}
                </div>

                <div className="p-7 sm:p-9 flex flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-accent dark:text-accent-light mb-2.5">
                    {project.badge}
                  </span>
                  <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5 flex-grow">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-md px-2.5 py-1"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent-dark text-white text-sm font-medium rounded-lg px-4 py-2.5 transition-colors"
                      >
                        Live Demo <ExternalLink size={14} />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-slate-300 dark:border-white/15 text-slate-700 dark:text-white text-sm font-medium rounded-lg px-4 py-2.5 hover:border-accent transition-colors"
                      >
                        <GithubIcon size={14} /> View GitHub
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {filtered.length > 1 && (
            <>
              <button
                onClick={() => goTo(index - 1, -1)}
                aria-label="Previous project"
                className="hidden sm:flex absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white dark:bg-navy-850 border border-slate-200 dark:border-white/10 items-center justify-center text-slate-600 dark:text-slate-200 shadow-md hover:border-accent transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => goTo(index + 1, 1)}
                aria-label="Next project"
                className="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white dark:bg-navy-850 border border-slate-200 dark:border-white/10 items-center justify-center text-slate-600 dark:text-slate-200 shadow-md hover:border-accent transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}
        </div>

        <div className="flex items-center justify-center gap-4 mt-6">
          <span className="text-xs font-medium text-slate-400 dark:text-slate-500 tabular-nums">
            {String(index + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-2">
            {filtered.map((p, i) => (
              <button
                key={p.id}
                onClick={() => goTo(i, i > index ? 1 : -1)}
                aria-label={`Go to project ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-6 bg-accent' : 'w-1.5 bg-slate-300 dark:bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
