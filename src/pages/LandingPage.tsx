import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, Star } from 'lucide-react';
import { Icon } from '@/components/ui/Icon';
import { FEATURES, HOW_IT_WORKS, TESTIMONIALS, FAQS } from '@/data/marketing';
import { BRAND } from '@/lib/config';
import { formatPrice } from '@/lib/utils';
import { cn } from '@/lib/utils';

export function LandingPage() {
  return (
    <>
      <Hero />
      <SocialProof />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Faq />
      <Pricing />
      <FinalCta />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-900 to-navy-950" />
      <div
        className="absolute inset-0 -z-10 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(214,169,68,0.25), transparent 40%), radial-gradient(circle at 80% 0%, rgba(84,112,171,0.25), transparent 40%)',
        }}
      />
      <div className="container-page py-20 text-center lg:py-28">
        <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-gold-300">
          <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
          {BRAND.tagline}
        </span>
        <h1 className="mx-auto mt-6 max-w-4xl font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          Everything You Need to Launch and Run a{' '}
          <span className="text-gold-400">Successful Short-Term Rental</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-navy-200">
          Checklists, templates, guides, calculators, and expert resources in one place.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/checkout" className="btn-gold px-7 py-3 text-base">
            Buy Lifetime Access <ArrowRight className="h-5 w-5" />
          </Link>
          <a href="#features" className="btn-outline border-white/20 bg-white/5 px-7 py-3 text-base text-white hover:bg-white/10">
            View Features
          </a>
        </div>
        <p className="mt-6 text-sm text-navy-300">
          One payment · Lifetime access · No subscription
        </p>
      </div>
    </section>
  );
}

function SocialProof() {
  const stats = [
    ['65+', 'Guides & Checklists'],
    ['15+', 'Video Tutorials'],
    ['6', 'Built-in Calculators'],
    ['∞', 'Lifetime Updates'],
  ];
  return (
    <section className="border-b border-navy-100 bg-white dark:border-navy-800 dark:bg-navy-900">
      <div className="container-page grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
        {stats.map(([n, label]) => (
          <div key={label} className="text-center">
            <p className="font-display text-3xl font-extrabold text-navy-900 dark:text-white">{n}</p>
            <p className="mt-1 text-sm text-navy-500 dark:text-navy-400">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-gold-500">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-lg text-navy-500 dark:text-navy-400">{subtitle}</p>}
    </div>
  );
}

function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="Features"
          title="A complete host toolkit"
          subtitle="Stop piecing it together from scattered blogs and videos. Everything a great host needs, organized and ready to use."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="card p-6">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-800 text-gold-400 dark:bg-gold-400 dark:text-navy-950">
                <Icon name={f.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-navy-900 dark:text-white">{f.title}</h3>
              <p className="mt-2 text-sm text-navy-500 dark:text-navy-400">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-white py-20 dark:bg-navy-900">
      <div className="container-page">
        <SectionHeading eyebrow="How It Works" title="Up and running in minutes" />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {HOW_IT_WORKS.map((step, i) => (
            <div key={step.title} className="relative text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gold-400 font-display text-xl font-extrabold text-navy-950">
                {i + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-navy-900 dark:text-white">{step.title}</h3>
              <p className="mt-2 text-sm text-navy-500 dark:text-navy-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20 py-20">
      <div className="container-page">
        <SectionHeading eyebrow="Testimonials" title="Loved by hosts at every stage" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="card flex flex-col p-6">
              <div className="mb-3 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                ))}
              </div>
              <blockquote className="flex-1 text-sm text-navy-700 dark:text-navy-200">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 border-t border-navy-100 pt-4 dark:border-navy-800">
                <p className="text-sm font-semibold text-navy-900 dark:text-white">{t.name}</p>
                <p className="text-xs text-navy-400">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-20 bg-white py-20 dark:bg-navy-900">
      <div className="container-page max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <div className="mt-12 divide-y divide-navy-100 dark:divide-navy-800">
          {FAQS.map((f, i) => (
            <div key={i} className="py-2">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left"
              >
                <span className="font-semibold text-navy-900 dark:text-white">{f.question}</span>
                <ChevronDown
                  className={cn(
                    'h-5 w-5 shrink-0 text-navy-400 transition-transform',
                    open === i && 'rotate-180',
                  )}
                />
              </button>
              {open === i && (
                <p className="pb-4 text-navy-600 dark:text-navy-300">{f.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const included = [
    'Every guide, checklist & template',
    'All video tutorials with progress tracking',
    'Startup, revenue, occupancy & ROI calculators',
    'Downloadable PDFs, spreadsheets & printables',
    'Bookmarks that sync to your account',
    'All future content & updates',
  ];
  return (
    <section id="pricing" className="scroll-mt-20 py-20">
      <div className="container-page max-w-lg">
        <SectionHeading eyebrow="Pricing" title="One payment. Lifetime access." />
        <div className="card mt-12 overflow-hidden">
          <div className="bg-navy-900 px-8 py-8 text-center text-white dark:bg-navy-950">
            <p className="text-sm font-semibold uppercase tracking-wider text-gold-400">
              Lifetime Access
            </p>
            <p className="mt-3 font-display text-5xl font-extrabold">{formatPrice(BRAND.price)}</p>
            <p className="mt-2 text-sm text-navy-300">Billed once. No subscription, ever.</p>
          </div>
          <div className="p-8">
            <ul className="space-y-3">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-navy-700 dark:text-navy-200">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/checkout" className="btn-gold mt-8 w-full py-3 text-base">
              Buy Lifetime Access <ArrowRight className="h-5 w-5" />
            </Link>
            <p className="mt-4 text-center text-xs text-navy-400">
              Secure checkout powered by Stripe.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-gradient-to-br from-navy-900 to-navy-950 py-16">
      <div className="container-page text-center">
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
          Ready to become a five-star host?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-navy-200">
          Join hosts who launched and scaled with BNB Titbits. Small tips, big bookings.
        </p>
        <Link to="/checkout" className="btn-gold mt-8 px-7 py-3 text-base">
          Get Lifetime Access <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}
