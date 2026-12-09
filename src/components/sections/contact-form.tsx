'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useId, useState, type FormEvent } from 'react';
import { ArrowRight, Check } from '@/components/brand/icons';
import { RollLabel } from '@/components/brand/pill';
import { ease } from '@/components/motion/reveal';
import { env } from '@/lib/env';
import { cn } from '@/lib/utils';

const topics = [
  'Getting started',
  'For my organisation',
  'Press',
  'Something else',
] as const;

/**
 * Contact form (Figma 142:767). This marketing site stores nothing: the form
 * composes an email in the visitor's own mail app, so no personal data ever
 * passes through this site. Health questions belong with the care team, so
 * the form asks people not to include any.
 */
export function ContactForm() {
  const [topic, setTopic] = useState<(typeof topics)[number]>(topics[0]);
  const [sent, setSent] = useState(false);
  const id = useId();
  const ready = Boolean(env.contactEmail);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '');
    const message = String(data.get('message') ?? '');
    const organisation = String(data.get('organisation') ?? '');
    const email = String(data.get('email') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const body = [
      message,
      '',
      `— ${name}${organisation ? `, ${organisation}` : ''}`,
      `Email: ${email}`,
      ...(phone ? [`Phone: ${phone}`] : []),
    ].join('\n');
    if (ready) {
      window.location.href = `mailto:${env.contactEmail}?subject=${encodeURIComponent(`CADIEUX · ${topic}`)}&body=${encodeURIComponent(body)}`;
    }
    setSent(true);
  };

  return (
    <div className="relative rounded-3xl bg-card p-6 md:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div
            key="sent"
            role="status"
            className="flex min-h-[28rem] flex-col items-center justify-center text-center"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease }}
          >
            <motion.span
              className="grid size-16 place-items-center rounded-full bg-navy text-cream"
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 16,
                delay: 0.15,
              }}
            >
              <Check className="size-6" />
            </motion.span>
            <p className="mt-6 text-card-title">
              {ready ? 'Your email is ready.' : 'Thank you.'}
            </p>
            <p className="mt-3 max-w-[22rem] text-label text-muted-foreground">
              {ready
                ? 'We opened it in your mail app. Press send there and a person will reply.'
                : 'Our contact address is being set up: [CONTACT EMAIL]. Please check back soon.'}
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-8 link-underline text-label"
            >
              Write another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            className="flex flex-col gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <fieldset>
              <legend className="text-label text-muted-foreground">
                What is it about?
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {topics.map((t) => (
                  <label
                    key={t}
                    className={cn(
                      'relative flex h-10 cursor-pointer items-center rounded-full border px-4 text-label transition-colors duration-500 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-navy',
                      topic === t
                        ? 'border-navy bg-navy text-cream'
                        : 'border-navy/20 hover-fine:border-navy',
                    )}
                  >
                    <input
                      type="radio"
                      name="topic"
                      value={t}
                      checked={topic === t}
                      onChange={() => setTopic(t)}
                      className="sr-only"
                    />
                    {t}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-6 md:grid-cols-2">
              <Field
                id={`${id}-name`}
                name="name"
                label="Your name"
                autoComplete="name"
                required
              />
              <Field
                id={`${id}-org`}
                name="organisation"
                label="Organisation (optional)"
                autoComplete="organization"
              />
              <Field
                id={`${id}-email`}
                name="email"
                label="Email address"
                type="email"
                autoComplete="email"
                // Needs a dot in the domain, e.g. name@example.com.
                pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
                title="An email address like name@example.com"
                required
              />
              <Field
                id={`${id}-phone`}
                name="phone"
                label="Phone number (optional)"
                type="tel"
                autoComplete="tel"
                // Digits, spaces, +, - and brackets; 6 to 20 characters.
                pattern="[0-9 +\(\)\-]{6,20}"
                title="Digits, spaces, +, - and brackets only"
              />
            </div>
            <Field
              id={`${id}-msg`}
              name="message"
              label="Your message"
              textarea
              required
            />
            <p className="text-caption text-muted-foreground">
              Please do not include health information here. This opens an email
              in your own mail app; this website does not store what you write.
            </p>
            <button
              type="submit"
              className="group/pill inline-flex h-12 items-center justify-center gap-2 self-start rounded-full bg-navy px-6 text-cream transition-[background-color,transform] duration-500 active:scale-[0.97] hover-fine:bg-[#2c4050]"
            >
              <RollLabel>Send message</RollLabel>
              <ArrowRight className="size-3.5 transition-transform duration-500 group-hover/pill:translate-x-1" />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  id,
  name,
  label,
  textarea = false,
  required = false,
  autoComplete,
  type = 'text',
  pattern,
  title,
}: {
  id: string;
  name: string;
  label: string;
  textarea?: boolean;
  required?: boolean;
  autoComplete?: string;
  type?: 'text' | 'email' | 'tel';
  pattern?: string;
  title?: string;
}) {
  const cls =
    'peer w-full rounded-none border-0 border-b border-navy/25 bg-transparent px-0 pt-6 pb-2 text-base text-navy outline-none transition-colors duration-500 placeholder:text-transparent focus:border-navy user-invalid:border-destructive';
  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={id}
          name={name}
          required={required}
          rows={5}
          placeholder={label}
          className={cn(cls, 'resize-none')}
        />
      ) : (
        <input
          id={id}
          name={name}
          required={required}
          type={type}
          pattern={pattern}
          title={title}
          placeholder={label}
          autoComplete={autoComplete}
          className={cls}
        />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute top-6 left-0 origin-left text-base text-muted-foreground transition-all duration-500 ease-brand peer-focus:top-0 peer-focus:text-caption peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-caption"
      >
        {label}
      </label>
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-navy transition-transform duration-700 ease-brand peer-focus:scale-x-100"
      />
    </div>
  );
}
