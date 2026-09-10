import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { contact } from '../data/content';

export default function Footer() {
  return (
    <footer className="py-10 px-5 sm:px-8 bg-white dark:bg-navy-950 border-t border-slate-200 dark:border-white/10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-2.5">
          <img src="/logo.png" alt="Kamva Maqinana logo" className="w-8 h-8 rounded-lg object-cover" />
          <div>
            <p className="font-display font-semibold text-sm text-slate-800 dark:text-white">Kamva Maqinana</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Graduate Software Developer</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-slate-500 dark:text-slate-400 hover:text-accent dark:hover:text-accent-light transition-colors">
            <GithubIcon size={17} />
          </a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-slate-500 dark:text-slate-400 hover:text-accent dark:hover:text-accent-light transition-colors">
            <LinkedinIcon size={17} />
          </a>
          <a href={`mailto:${contact.email}`} aria-label="Email" className="text-slate-500 dark:text-slate-400 hover:text-accent dark:hover:text-accent-light transition-colors">
            <Mail size={17} />
          </a>
        </div>

        <div className="text-xs text-slate-400 dark:text-slate-500 text-center sm:text-right">
          <p>© 2026 Kamva Maqinana</p>
          <p>Built with React</p>
        </div>
      </div>
    </footer>
  );
}
