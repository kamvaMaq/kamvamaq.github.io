import { motion } from 'framer-motion';
import {
  Layers, Server, Share2, Database, Brain, Landmark, Boxes, Lightbulb,
} from 'lucide-react';
import { coreStrengths } from '../data/content';

const icons = [Layers, Server, Share2, Database, Brain, Landmark, Boxes, Lightbulb];

const reveal = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function About() {
  return (
    <section id="about" className="py-20 px-5 sm:px-8 bg-white dark:bg-navy-950">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <p className="text-accent dark:text-accent-light text-sm font-semibold tracking-wide mb-2">ABOUT</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-10 max-w-xl">
            Building practical software with purpose.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="text-slate-600 dark:text-slate-300 leading-relaxed space-y-4"
          >
            <p>
              I&apos;m a Junior Software Developer who graduated with a{' '}
              <strong className="text-slate-800 dark:text-white">National Diploma in Information Technology</strong>{' '}
              from <strong className="text-slate-800 dark:text-white">Nelson Mandela University</strong> in April 2026.
              I have hands-on experience with C#, .NET, ASP.NET Core, Entity Framework and SQL Server, and I&apos;m currently completing CAPACITI&apos;s software development programme under coaching and mentorship.
            </p>
            <p>
              I&apos;ve built database-driven web applications and REST APIs, and completed Software Testing
              &amp; Quality Assurance training with a manual testing project covering test planning, test
              case design, execution and defect logging. My other projects span fintech and AI-powered tools.
            </p>
            <p>
              I&apos;m comfortable with object-oriented programming, debugging, Git/GitHub and documenting
              solutions, and I&apos;m eager to learn from senior developers as I grow.
            </p>
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <h3 className="font-display font-semibold text-sm tracking-wide text-slate-400 dark:text-slate-500 uppercase mb-4">
              Core Strengths
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {coreStrengths.map((strength, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <div
                    key={strength}
                    className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-white/10 rounded-lg px-3.5 py-3"
                  >
                    <Icon size={16} className="text-accent dark:text-accent-light shrink-0" />
                    <span>{strength}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
