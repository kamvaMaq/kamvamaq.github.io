import { motion } from 'framer-motion';
import { Download, ArrowRight, Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { stats, contact } from '../data/content';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: 'easeOut' },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-32 pb-16 px-5 sm:px-8 overflow-hidden bg-white dark:bg-navy-950"
    >
      <div className="absolute inset-0 bg-grid-light dark:bg-grid-dark bg-grid opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="flex items-center gap-2 text-accent dark:text-accent-light text-sm font-semibold tracking-wide mb-4"
          >
            <span className="w-6 h-px bg-accent dark:bg-accent-light" /> HELLO, I&apos;M
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-slate-900 dark:text-white mb-4"
          >
            Kamva <span className="text-accent dark:text-accent-light">Maqinana</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="text-lg font-medium text-slate-500 dark:text-slate-400 mb-5"
          >
            Junior Software Developer
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="text-slate-600 dark:text-slate-300 max-w-lg mb-8 leading-relaxed"
          >
            Hands-on with C#, .NET, ASP.NET Core and SQL Server, building database-driven web
            applications and REST APIs, backed by manual software testing and QA training.
            Eager to contribute to the development, testing and support of production systems.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            className="flex flex-wrap items-center gap-3 mb-6"
          >
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-medium text-sm rounded-lg px-5 py-3 transition-colors"
            >
              Let&apos;s Work Together <ArrowRight size={16} />
            </a>
            <a
              href="/Kamva_Maqinana_CV.pdf"
              download
              className="inline-flex items-center gap-2 border border-slate-300 dark:border-white/15 text-slate-700 dark:text-white font-medium text-sm rounded-lg px-5 py-3 hover:border-accent dark:hover:border-accent-light transition-colors"
            >
              <Download size={16} /> Download CV
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={5}
            className="flex items-center gap-5 mb-10"
          >
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-accent dark:hover:text-accent-light transition-colors">
              <GithubIcon size={16} /> GitHub
            </a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-accent dark:hover:text-accent-light transition-colors">
              <LinkedinIcon size={16} /> LinkedIn
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={6}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-slate-200 dark:border-white/10 pt-6 max-w-lg"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display font-bold text-xl text-slate-900 dark:text-white">{s.value}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="absolute w-64 h-72 sm:w-72 sm:h-80 -right-4 -top-4 rounded-2xl bg-gradient-to-br from-accent/25 to-accent-light/10 dark:from-accent/25 dark:to-accent-light/10 -z-10" />
          <div className="relative w-64 sm:w-72 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-xl">
            <img
              src="/kamva_pic.jpg"
              alt="Portrait of Kamva Maqinana, Junior Software Developer"
              className="w-full h-full object-cover"
              width={480}
              height={640}
              loading="eager"
            />
          </div>

          <div className="absolute -bottom-4 -left-4 sm:-left-8 bg-white dark:bg-navy-850 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 shadow-lg flex items-center gap-2">
            <Code2 size={15} className="text-accent dark:text-accent-light" />
            <span className="text-xs font-medium text-slate-700 dark:text-slate-200">Software Developer</span>
          </div>

          <div className="absolute top-3 -left-6 sm:-left-10 bg-white dark:bg-navy-850 border border-slate-200 dark:border-white/10 rounded-xl px-3.5 py-2 shadow-lg">
            <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
              C# • .NET • React • AI
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
