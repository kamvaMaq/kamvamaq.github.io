import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { contact } from '../data/content';

const reveal = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('email', form.email);
      fd.append('message', form.message);
      fd.append('_subject', 'New message from your portfolio site');
      fd.append('_template', 'box');
      fd.append('_captcha', 'false');

      const res = await fetch(`https://formsubmit.co/${contact.email}`, {
        method: 'POST',
        body: fd,
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-20 px-5 sm:px-8 bg-slate-50 dark:bg-navy-900">
      <div className="max-w-6xl mx-auto">
        <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          <p className="text-accent dark:text-accent-light text-sm font-semibold tracking-wide mb-2">GET IN TOUCH</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-4">
            Let&apos;s build something meaningful.
          </h2>
          <p className="text-slate-600 dark:text-slate-300 max-w-lg mb-2">
            I&apos;m open to opportunities, collaborations and conversations around software
            development, AI and technology.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400 mb-10">
            <span className="w-2 h-2 rounded-full bg-emerald-500" /> Open to opportunities
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} className="space-y-4">
            <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200 bg-white dark:bg-navy-850 border border-slate-200 dark:border-white/10 rounded-lg px-4 py-3.5 hover:border-accent transition-colors">
              <Mail size={17} className="text-accent dark:text-accent-light" /> {contact.email}
            </a>
            <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200 bg-white dark:bg-navy-850 border border-slate-200 dark:border-white/10 rounded-lg px-4 py-3.5">
              <MapPin size={17} className="text-accent dark:text-accent-light" /> {contact.location}
            </div>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200 bg-white dark:bg-navy-850 border border-slate-200 dark:border-white/10 rounded-lg px-4 py-3.5 hover:border-accent transition-colors">
              <LinkedinIcon size={17} className="text-accent dark:text-accent-light" /> LinkedIn
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200 bg-white dark:bg-navy-850 border border-slate-200 dark:border-white/10 rounded-lg px-4 py-3.5 hover:border-accent transition-colors">
              <GithubIcon size={17} className="text-accent dark:text-accent-light" /> GitHub
            </a>
          </motion.div>

          <motion.form
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            onSubmit={handleSubmit}
            className="bg-white dark:bg-navy-850 border border-slate-200 dark:border-white/10 rounded-2xl p-6 sm:p-7"
          >
            <div className="mb-4">
              <label htmlFor="name" className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Name</label>
              <input
                id="name" name="name" required value={form.name} onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-transparent px-3.5 py-2.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="Jane Recruiter"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="email" className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Email</label>
              <input
                id="email" name="email" type="email" required value={form.email} onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-transparent px-3.5 py-2.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="jane@company.com"
              />
            </div>
            <div className="mb-5">
              <label htmlFor="message" className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Message</label>
              <textarea
                id="message" name="message" rows={4} required value={form.message} onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-transparent px-3.5 py-2.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent resize-y"
                placeholder="Tell me about the opportunity..."
              />
            </div>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark disabled:opacity-60 text-white text-sm font-medium rounded-lg px-5 py-3 transition-colors"
            >
              {status === 'sending' ? 'Sending…' : <>Send Message <Send size={15} /></>}
            </button>

            {status === 'success' && (
              <p className="flex items-center gap-1.5 text-sm text-emerald-600 dark:text-emerald-400 mt-3">
                <CheckCircle size={15} /> Message sent — I&apos;ll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="flex items-center gap-1.5 text-sm text-red-500 mt-3">
                <AlertCircle size={15} /> Something went wrong — email me directly at {contact.email}.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
