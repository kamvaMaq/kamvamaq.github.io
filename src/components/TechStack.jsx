import { motion } from 'framer-motion';
import { techStack } from '../data/content';

const reveal = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function TechStack() {
  return (
    <section className="py-20 px-5 sm:px-8 bg-slate-50 dark:bg-navy-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <p className="text-accent dark:text-accent-light text-sm font-semibold tracking-wide mb-2">TECH STACK</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-10">
            Technologies I work with.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(techStack).map(([group, items], idx) => (
            <motion.div
              key={group}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white dark:bg-navy-850 border border-slate-200 dark:border-white/10 rounded-xl p-5"
            >
              <h3 className="font-display font-semibold text-sm text-slate-800 dark:text-white mb-3.5">
                {group}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-md px-2.5 py-1.5"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
