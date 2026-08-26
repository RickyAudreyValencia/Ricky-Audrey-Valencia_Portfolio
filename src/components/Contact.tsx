import { Github, Linkedin, Mail, Send } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { profile } from '../models/portfolioModel';
import { Section } from './Section';

const contacts = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'LinkedIn', value: profile.linkedinDisplay, href: profile.linkedin, icon: Linkedin },
  { label: 'GitHub', value: profile.githubDisplay, href: profile.github, icon: Github },
];

export function Contact() {
  const [submitMessage, setSubmitMessage] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    const body = [`Name: ${name}`, `Email: ${email}`, '', message].join('\n');

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      profile.email,
    )}&su=${encodeURIComponent('Portfolio Contact')}&body=${encodeURIComponent(body)}`;

    setSubmitMessage('Draft pesan dibuka di Gmail. Silakan periksa lalu kirim pesannya.');
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something useful."
      description="Terbuka untuk internship, junior roles, dan kolaborasi project web atau mobile."
    >
      <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-white/10 bg-slate-900/[0.58] p-6 shadow-soft light:border-slate-200 light:bg-white"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold text-slate-200 light:text-slate-800">Name</span>
              <input
                type="text"
                name="name"
                required
                minLength={2}
                className="mt-2 w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-sky-300 light:border-slate-200 light:bg-slate-50 light:text-slate-950"
                placeholder="Your name"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-200 light:text-slate-800">Email</span>
              <input
                type="email"
                name="email"
                required
                className="mt-2 w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-sky-300 light:border-slate-200 light:bg-slate-50 light:text-slate-950"
                placeholder="you@example.com"
              />
            </label>
          </div>
          <label className="mt-5 block">
            <span className="text-sm font-semibold text-slate-200 light:text-slate-800">Message</span>
            <textarea
              name="message"
              required
              minLength={10}
              rows={7}
              className="mt-2 w-full resize-none rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-sky-300 light:border-slate-200 light:bg-slate-50 light:text-slate-950"
              placeholder="Tell me about the opportunity or project."
            />
          </label>
          <button
            type="submit"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 sm:w-auto"
          >
            Send Message <Send size={17} />
          </button>
          <p role="status" aria-live="polite" className="mt-3 text-sm text-slate-400 light:text-slate-600">
            {submitMessage}
          </p>
        </form>
        <div className="grid gap-4">
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.035] p-5 transition hover:-translate-y-1 hover:border-white/20 light:border-slate-200 light:bg-white"
            >
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-sky-400/10 text-sky-300 light:bg-sky-50 light:text-sky-700">
                <contact.icon size={22} />
              </span>
              <span>
                <span className="block text-sm text-slate-400 light:text-slate-500">{contact.label}</span>
                <span className="block font-semibold text-white light:text-slate-950">{contact.value}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}
