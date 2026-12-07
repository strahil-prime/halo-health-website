import Image from 'next/image';
import { photos } from '@/assets/photos';
import { Eyebrow } from '@/components/brand/eyebrow';
import { Pill } from '@/components/brand/pill';
import { PlainHead } from '@/components/sections/blocks';
import { ContactForm } from '@/components/sections/contact-form';
import { Reveal } from '@/components/motion/reveal';
import { Closing } from '@/components/site/closing';
import { LocaleNotice } from '@/components/site/locale-notice';
import { env } from '@/lib/env';
import { asLocale, pageMetadata } from '@/lib/metadata';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/contact'>) {
  return pageMetadata(
    asLocale((await params).lang),
    '/contact',
    'Contact',
    'Write to the CADIEUX team. A person will reply.',
  );
}

export default function ContactPage() {
  const email = env.contactEmail || '[CONTACT EMAIL]';
  const clinic = photos['team-clinic'];
  return (
    <>
      <LocaleNotice />
      <PlainHead
        eyebrow="Contact"
        title={['Talk to', 'our team.']}
        body="Questions about getting started, or about CADIEUX for your organisation? Write to us and a person will reply."
        crumbs={[{ label: 'Contact' }]}
      />
      <section className="section-y pt-12 md:pt-16">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <div className="flex flex-col gap-4 lg:col-span-4 lg:col-start-9">
            <Reveal className="rounded-2xl border border-border p-6">
              <Eyebrow>Email</Eyebrow>
              {env.contactEmail ? (
                <a
                  href={`mailto:${env.contactEmail}`}
                  className="mt-3 block link-underline text-title"
                >
                  {email}
                </a>
              ) : (
                <p className="mt-3 text-title">{email}</p>
              )}
            </Reveal>
            <Reveal
              delay={0.08}
              className="rounded-2xl border border-border p-6"
            >
              <Eyebrow>Already a member?</Eyebrow>
              <p className="mt-3 text-label text-muted-foreground">
                For anything about your health or your plan, message your care
                team in the app.
              </p>
              <Pill
                href="platform:sign-in"
                variant="outline"
                size="md"
                className="mt-5"
              >
                Sign in
              </Pill>
            </Reveal>
            <Reveal delay={0.16} className="rounded-2xl bg-navy p-6 text-cream">
              <Eyebrow>In an emergency</Eyebrow>
              <p className="mt-3 text-label text-cream/80">
                CADIEUX is preventive care, not an emergency service. In an
                emergency, call your local emergency number.
              </p>
            </Reveal>
            <Reveal
              delay={0.24}
              className="overflow-hidden rounded-2xl bg-card"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={clinic.src}
                  alt={clinic.alt}
                  fill
                  sizes="(min-width: 1024px) 400px, 100vw"
                  placeholder="blur"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <Eyebrow>Partner clinic</Eyebrow>
                <p className="mt-3 text-label text-muted-foreground">
                  [PLACEHOLDER: clinic name and address]
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <Closing />
    </>
  );
}
