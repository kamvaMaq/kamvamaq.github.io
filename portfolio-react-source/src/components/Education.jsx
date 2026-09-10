import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { education } from '../data/content';

const reveal = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Education() {
  return (
    <section id="education" className="py-20 px-5 sm:px-8 bg-slate-50 dark:bg-navy-900">
      <div className="max-w-6xl mx-auto">
        <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          <p className="text-accent dark:text-accent-light text-sm font-semibold tracking-wide mb-2">EDUCATION</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-10">
            Academic background.
          </h2>
        </motion.div>

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="bg-white dark:bg-navy-850 border border-slate-200 dark:border-white/10 rounded-2xl p-7 sm:p-9 max-w-3xl"
        >
          <div className="flex items-start gap-4 mb-5">
            <div className="w-11 h-11 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
              <GraduationCap size={20} className="text-accent dark:text-accent-light" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white mb-1">
                {education.degree}
              </h3>
              <p className="text-accent dark:text-accent-light text-sm font-medium">{education.institution}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{education.date}</p>
            </div>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
            <span className="font-semibold text-slate-800 dark:text-white">Specialization:</span> {education.specialization}
          </p>

          <p className="text-sm font-semibold text-slate-800 dark:text-white mb-3">Relevant Coursework</p>
          <div className="flex flex-wrap gap-2">
            {education.coursework.map((c) => (
              <span
                key={c}
                className="text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-md px-2.5 py-1.5"
              >
                {c}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
