import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Check, Instagram, Play } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { PortfolioModal, PortfolioSlot } from './components/PortfolioModal';
import { Reveal } from './components/Reveal';

const INSTAGRAM_URL = 'https://instagram.com/thesteadycam';
const HERO_IMAGE = '/src/assets/images/steadycam_hero_studio_1795796905890.jpg';

const SERVICES = [
  {
    number: '01',
    title: 'Reels',
    description: 'Short-form content that converts',
    detail: 'Hook-first pacing, sharp framing, and clean sound design built to turn views into DMs and orders.',
  },
  {
    number: '02',
    title: 'Product & Food Shoots',
    description: 'Make your product look worth buying',
    detail: 'Controlled lighting, crisp macro textures, and tactile motion that elevate everyday products on screen.',
  },
  {
    number: '03',
    title: 'Before/After Edits',
    description: 'Turn raw clips into scroll-stoppers',
    detail: 'Send us your phone footage. We cut the dead air, grade the color, and deliver a punchy vertical edit.',
  },
];

const STEPS = [
  {
    step: '1',
    text: 'DM us your brand and what you sell.',
    detail: 'Share your product, handle, or a quick reference on Instagram.',
  },
  {
    step: '2',
    text: 'We send a concept and a quote.',
    detail: 'Clear creative direction and straightforward pricing before we roll.',
  },
  {
    step: '3',
    text: 'We shoot, edit, and deliver.',
    detail: 'Ready-to-post vertical Reels delivered fast for your feed and ads.',
  },
];

const PORTFOLIO_SLOTS: PortfolioSlot[] = [
  {
    id: 'Reel 01',
    title: 'D2C Product Launch',
    category: 'Product Reel',
    format: '9:16 Vertical',
    note: 'Placeholder slot — swap with your finished product showcase Reel or cover frame.',
  },
  {
    id: 'Reel 02',
    title: 'Delhi Cafe & Pour',
    category: 'Food Shoot',
    format: '9:16 Vertical',
    note: 'Placeholder slot — swap with your food or hospitality Reel thumbnail.',
  },
  {
    id: 'Reel 03',
    title: 'Raw Clip Transformation',
    category: 'Before / After Edit',
    format: '9:16 Vertical',
    note: 'Placeholder slot — swap with a before-and-after client edit comparison.',
  },
  {
    id: 'Reel 04',
    title: 'Founder Brand Story',
    category: 'Studio Reel',
    format: '9:16 Vertical',
    note: 'Placeholder slot — swap with a founder-led or retail brand Reel.',
  },
];

export default function App() {
  const [selectedSlot, setSelectedSlot] = useState<PortfolioSlot | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const scrollToPortfolio = () => {
    const el = document.getElementById('portfolio');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0D1117] text-white">
      <Navbar />

      <main>
        {/* 1. HERO */}
        <section className="relative overflow-hidden border-b border-white/[0.08]">
          {/* Subtle atmospheric blue ambient light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[#2F6BFF]/[0.08] blur-[120px]"
          />

          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:px-8 lg:py-32">
            <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left Column: Primary Focal Typography & CTAs */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-center lg:col-span-7"
              >
                <p className="mb-5 text-sm font-medium tracking-wide text-[#9BA3B4]">
                  The Steadycam <span aria-hidden="true" className="mx-2 text-white/25">·</span> Delhi Content Studio
                </p>

                <h1 className="font-display text-[clamp(2.65rem,5.2vw,4.5rem)] font-bold leading-[1.04] tracking-tight text-white [text-wrap:balance]">
                  Reels that actually sell.
                </h1>

                <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#9BA3B4] sm:text-xl">
                  A video content studio for small Delhi brands and creators. Great content, without the agency price.
                </p>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#2F6BFF] px-6 text-base font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2459DB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117]"
                  >
                    <span>Book your first Reel - ₹999</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={scrollToPortfolio}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/15 bg-transparent px-6 text-base font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117]"
                  >
                    <span>See our work</span>
                    <ArrowDown className="h-4 w-4 text-[#9BA3B4]" />
                  </button>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 text-sm text-[#8B949E]">
                  <span>First Reel ₹999</span>
                  <span aria-hidden="true" className="text-white/20">·</span>
                  <span>Shot &amp; edited in Delhi</span>
                  <span aria-hidden="true" className="text-white/20">·</span>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-[#2F6BFF]"
                  >
                    @thesteadycam
                  </a>
                </div>
              </motion.div>

              {/* Right Column: Studio Gimbal Frame */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5"
              >
                <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-white/10 bg-[#131820] lg:min-h-[460px]">
                  {!heroImgFailed ? (
                    <img
                      src={HERO_IMAGE}
                      alt="Cinema camera mounted on a motorized gimbal inside The Steadycam studio"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                    />
                  ) : (
                    <div className="flex h-full min-h-[340px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#161D27] via-[#10151D] to-[#0D1117] p-8 text-center">
                      <span className="font-display text-lg font-semibold text-white">
                        The Steadycam Studio
                      </span>
                      <span className="mt-1 text-sm text-[#9BA3B4]">
                        Delhi · Short-form Production
                      </span>
                    </div>
                  )}

                  {/* Measured dark contrast scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1117]/90 via-[#0D1117]/20 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                    <div>
                      <p className="text-xs font-medium text-[#9BA3B4]">Starter Offer</p>
                      <p className="mt-1 font-display text-lg font-semibold text-white tabular-nums">
                        First Reel — ₹999
                      </p>
                    </div>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[#6B96FF] transition-colors hover:text-white"
                    >
                      DM to book →
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. THE PROBLEM */}
        <section className="border-b border-white/[0.08]">
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:px-8">
            <Reveal className="max-w-3xl">
              <p className="mb-4 text-sm font-medium text-[#2F6BFF]">The problem</p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.125rem)] font-bold leading-[1.12] tracking-tight text-white [text-wrap:balance]">
                Good video shouldn&apos;t cost a fortune.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-[#9BA3B4] sm:text-xl">
                Small brands live or die by their content, but agencies cost more than your monthly rent. We fixed that.
              </p>
            </Reveal>
          </div>
        </section>

        {/* 3. WHAT WE DO */}
        <section id="services" className="scroll-mt-20 border-b border-white/[0.08]">
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:px-8">
            <Reveal className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 text-sm font-medium text-[#2F6BFF]">What we do</p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Built for attention and sales.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#9BA3B4]">
                Focused studio services tailored for growing brands, cafés, and creators in Delhi.
              </p>
            </Reveal>

            <div className="grid gap-6 md:grid-cols-3">
              {SERVICES.map((service, index) => (
                <Reveal key={service.number} delay={index * 0.06}>
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#131820] p-7 transition-colors duration-200 hover:border-white/20 sm:p-8">
                    <div>
                      <span className="font-display text-sm font-semibold text-[#2F6BFF] tabular-nums">
                        {service.number}
                      </span>
                      <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-base font-medium text-white/90">
                        {service.description}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#9BA3B4]">
                        {service.detail}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. HOW IT WORKS */}
        <section id="process" className="scroll-mt-20 border-b border-white/[0.08]">
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:px-8">
            <Reveal className="mb-14">
              <p className="mb-3 text-sm font-medium text-[#2F6BFF]">How it works</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Three steps from DM to delivery.
              </h2>
            </Reveal>

            <div className="grid gap-8 border-t border-white/[0.08] pt-10 md:grid-cols-3 md:gap-10">
              {STEPS.map((item, index) => (
                <Reveal key={item.step} delay={index * 0.06}>
                  <div className="flex flex-col">
                    <span className="font-display text-4xl font-bold tracking-tight text-[#2F6BFF] tabular-nums sm:text-5xl">
                      {item.step}.
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-white">
                      {item.text}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#9BA3B4]">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. PRICING */}
        <section id="pricing" className="scroll-mt-20 border-b border-white/[0.08]">
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:px-8">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-[#2F6BFF]/45 bg-[#131820] p-8 sm:p-12 lg:p-14">
                {/* Subtle accent wash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2F6BFF]/15 blur-[90px]"
                />

                <div className="relative grid items-center gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <p className="text-sm font-medium text-[#6B96FF]">Pricing</p>
                    <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white tabular-nums sm:text-5xl">
                      First Reel - ₹999
                    </h2>
                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#9BA3B4]">
                      Shot, edited, and delivered. A real studio result at a price you can start with.
                    </p>

                    <div className="mt-8 grid gap-3 text-sm text-white/90 sm:grid-cols-2">
                      <div className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-[#2F6BFF]" />
                        <span>Concept &amp; shot planning</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-[#2F6BFF]" />
                        <span>Stabilized studio shoot</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-[#2F6BFF]" />
                        <span>Color grade, cuts &amp; audio</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-[#2F6BFF]" />
                        <span>Ready-to-post 9:16 export</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-4 border-t border-white/10 pt-8 lg:col-span-5 lg:items-end lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                    <div className="lg:text-right">
                      <p className="text-sm text-[#9BA3B4]">Introductory studio reel</p>
                      <p className="mt-1 font-display text-4xl font-bold text-white tabular-nums sm:text-5xl">
                        ₹999
                      </p>
                    </div>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#2F6BFF] px-6 text-base font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#2459DB] sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#131820]"
                    >
                      <span>Book your first Reel - ₹999</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6. PORTFOLIO */}
        <section id="portfolio" className="scroll-mt-20 border-b border-white/[0.08]">
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:px-8">
            <Reveal className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 text-sm font-medium text-[#2F6BFF]">Portfolio</p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Selected work
                </h2>
              </div>
              <p className="text-sm text-[#9BA3B4]">
                Click any frame to preview slot details.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PORTFOLIO_SLOTS.map((slot, index) => (
                <Reveal key={slot.id} delay={index * 0.05}>
                  <button
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className="group relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#21262D] p-5 text-left transition-transform duration-200 hover:-translate-y-1 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117]"
                  >
                    {/* Subtle neutral grey tonal block surface for easy real-work swapping */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-br from-[#2A3038] via-[#21262D] to-[#191E24] transition-transform duration-300 group-hover:scale-[1.03]"
                    />

                    {/* Dark overlay */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/95 via-[#0D1117]/45 to-[#0D1117]/30"
                    />

                    {/* Top row */}
                    <div className="relative z-10 flex items-center justify-between text-xs font-medium text-[#9BA3B4]">
                      <span>{slot.id}</span>
                      <span>{slot.format}</span>
                    </div>

                    {/* Center play affordance */}
                    <div className="relative z-10 flex items-center justify-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#0D1117]/75 text-white transition-all duration-200 group-hover:border-[#2F6BFF] group-hover:bg-[#2F6BFF]">
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      </span>
                    </div>

                    {/* Bottom title */}
                    <div className="relative z-10">
                      <p className="text-xs font-medium text-[#9BA3B4]">{slot.category}</p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white">
                        {slot.title}
                      </h3>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FINAL CTA */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 h-[320px] w-[640px] -translate-x-1/2 rounded-full bg-[#2F6BFF]/[0.08] blur-[120px]"
          />

          <div className="relative mx-auto max-w-4xl px-6 py-28 text-center sm:py-36 lg:px-8">
            <Reveal>
              <h2 className="font-display text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-white [text-wrap:balance]">
                Ready for content that actually books customers?
              </h2>

              <p className="mx-auto mt-5 max-w-lg text-base text-[#9BA3B4] sm:text-lg">
                Start with your first Reel for ₹999. Send us a message and let&apos;s plan your shoot.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 items-center justify-center gap-2.5 rounded-lg bg-[#2F6BFF] px-8 text-base font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#2459DB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117]"
                >
                  <Instagram className="h-5 w-5" />
                  <span>DM us on Instagram</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <p className="text-sm text-[#8B949E]">
                  First Reel ₹999 <span aria-hidden="true" className="mx-1.5">·</span> @thesteadycam <span aria-hidden="true" className="mx-1.5">·</span> Delhi
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <footer className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-[#8B949E] sm:flex-row sm:items-center lg:px-8">
          <p>The Steadycam · Content Studio · Delhi</p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-white/90 transition-colors hover:text-[#2F6BFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6BFF] rounded-sm"
          >
            @thesteadycam
          </a>
        </div>
      </footer>

      <PortfolioModal
        slot={selectedSlot}
        onClose={() => setSelectedSlot(null)}
        instagramUrl={INSTAGRAM_URL}
      />
    </div>
  );
}
