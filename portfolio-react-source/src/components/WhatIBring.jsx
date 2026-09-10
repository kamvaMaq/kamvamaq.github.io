import { motion } from 'framer-motion';
import { valueProps } from '../data/content';

const reveal = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function WhatIBring() {
  return (
    <section className="py-20 px-5 sm:px-8 bg-white dark:bg-navy-950">
      <div className="max-w-6xl mx-auto">
        <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          <p className="text-accent dark:text-accent-light text-sm font-semibold tracking-wide mb-2">WHAT I BRING</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-10">
            A practical, growth-minded approach.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {valueProps.map((v, i) => (
            <motion.div
              key={v.number}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.06 }}
              className="border border-slate-200 dark:border-white/10 rounded-xl p-6"
            >
              <span className="font-display font-bold text-2xl text-accent/30 dark:text-accent-light/25 block mb-3">
                {v.number}
              </span>
              <h3 className="font-display font-semibold text-slate-900 dark:text-white mb-2">{v.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
