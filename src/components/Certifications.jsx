import { motion } from 'framer-motion';
import { ShieldCheck, ExternalLink } from 'lucide-react';
import { certifications } from '../data/content';

const reveal = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 px-5 sm:px-8 bg-white dark:bg-navy-950">
      <div className="max-w-6xl mx-auto">
        <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          <p className="text-accent dark:text-accent-light text-sm font-semibold tracking-wide mb-2">CERTIFICATIONS</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-10">
            Continuous learning, verified.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.05 }}
              className="bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-white/10 rounded-xl p-5 flex flex-col"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <ShieldCheck size={18} className="text-accent dark:text-accent-light" />
              </div>
              <h3 className="font-display font-semibold text-sm text-slate-900 dark:text-white mb-1.5 leading-snug">
                {cert.title}
              </h3>
              {cert.issuer && (
                <p className="text-xs text-accent dark:text-accent-light font-medium mb-1">{cert.issuer}</p>
              )}
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">{cert.date}</p>
              {cert.credentialFile && (
                <a
                  href={cert.credentialFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-accent dark:hover:text-accent-light transition-colors"
                >
                  View Credential <ExternalLink size={12} />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
