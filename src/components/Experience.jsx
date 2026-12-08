import { motion } from 'framer-motion';
import { BriefcaseBusiness, MapPin, Calendar } from 'lucide-react';
import { experience } from '../data/content';

const reveal = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-5 sm:px-8 bg-white dark:bg-navy-950">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <p className="text-accent dark:text-accent-light text-sm font-semibold tracking-wide mb-2">EXPERIENCE</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-10">
            Where I&apos;ve put these skills to work.
          </h2>
        </motion.div>

        <div className="relative border-l-2 border-slate-200 dark:border-white/10 pl-8 max-w-2xl">
          {experience.map((job, i) => (
            <motion.div
              key={job.role}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1 }}
              className="relative pb-2"
            >
              <span className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-accent ring-4 ring-white dark:ring-navy-950" />
              <div className="bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-white/10 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-1">
                  <BriefcaseBusiness size={16} className="text-accent dark:text-accent-light" />
                  <h3 className="font-display font-semibold text-slate-900 dark:text-white">{job.role}</h3>
                  {job.current && (
                    <span className="text-[10px] font-semibold uppercase tracking-wide bg-accent/10 text-accent dark:text-accent-light rounded-full px-2 py-0.5">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-accent dark:text-accent-light text-sm font-medium mb-3">{job.company}</p>
                <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400 mb-4">
                  <span className="flex items-center gap-1.5"><Calendar size={13} /> {job.date}</span>
                  <span className="flex items-center gap-1.5"><MapPin size={13} /> {job.location}</span>
                </div>
                {job.bullets ? (
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed list-disc pl-5 marker:text-accent">
                    {job.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                ) : (
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{job.description}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
