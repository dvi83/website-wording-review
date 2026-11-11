import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  BarChart3, Laptop, Search, ClipboardList, Handshake, Network, Zap, Ear, Heart,
  Ruler, Rocket, MessageCircle, Mail, MapPin, Clock,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FIT Business Support — Finance & IT Help for UK Small Businesses" },
      {
        name: "description",
        content:
          "A husband-and-wife team helping UK small businesses get their finances clear and their IT working. We listen first, then build a plan with you.",
      },
      {
        property: "og:title",
        content: "FIT Business Support — Finance & IT Help for UK Small Businesses",
      },
      {
        property: "og:description",
        content:
          "Veronica and Denis Vladiuc help UK small businesses fix cashflow visibility, reporting, systems and security — practically, and in plain English.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://fitbss.com/" },
      { property: "og:image", content: "https://fitbss.com/og-image.jpg" },
      { name: "twitter:image", content: "https://fitbss.com/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://fitbss.com/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "FIT Business Support",
          legalName: "FIT Business Support LLP",
          description:
            "Finance and IT support for UK small businesses, run by a husband-and-wife team.",
          areaServed: "United Kingdom",
          email: "hello@fitbss.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "26 Woodlands Road",
            addressLocality: "Sittingbourne",
            addressRegion: "Kent",
            postalCode: "ME10 4SP",
            addressCountry: "GB",
          },
          founder: [
            { "@type": "Person", name: "Veronica Vladiuc", jobTitle: "Management Accountant" },
            { "@type": "Person", name: "Denis Vladiuc", jobTitle: "IT Specialist" },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#about", label: "About" },
  { href: "#approach", label: "Approach" },
  { href: "#outcomes", label: "Outcomes" },
  { href: "#why-us", label: "Why Us" },
  { href: "#costs", label: "Costs" },
];

function GoldRule({ center = false }: { center?: boolean }) {
  return (
    <div
      className={`mt-3 h-[3px] w-15 rounded-full bg-gold ${center ? "mx-auto" : ""}`}
      style={{ width: 60 }}
    />
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-background text-foreground">
      {/* NAV */}
      <nav className="sticky top-0 z-50 border-b-2 border-gold bg-navy">
        <div className="mx-auto flex max-w-[1140px] items-center justify-between px-6 py-3">
          <a href="#top" className="flex items-center gap-3">
            <span className="rounded-md bg-gold px-3 py-1 text-lg font-extrabold tracking-wider text-navy">
              FIT
            </span>
            <span className="leading-tight text-white">
              <span className="block text-sm font-medium">Business Support</span>
              <span className="block text-xs text-gold">Finance &amp; IT Services</span>
            </span>
          </a>
          <ul className="hidden items-center gap-7 md:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="text-sm font-medium text-white/80 transition-colors hover:text-gold"
                >
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="rounded-md bg-gold px-4 py-2 text-sm font-bold text-navy transition-colors hover:bg-gold-light"
              >
                Get in Touch
              </a>
            </li>
          </ul>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex flex-col gap-[5px] p-2 md:hidden"
          >
            <span className="h-0.5 w-6 rounded bg-white" />
            <span className="h-0.5 w-6 rounded bg-white" />
            <span className="h-0.5 w-6 rounded bg-white" />
          </button>
        </div>
        {menuOpen && (
          <div className="flex flex-col bg-navy-mid px-6 py-2 md:hidden">
            {[...NAV, { href: "#contact", label: "Get in Touch" }].map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/10 py-3 text-sm text-white/85 last:border-b-0"
              >
                {n.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <header
        id="top"
        className="bg-gradient-to-br from-navy to-navy-light px-6 py-24 text-white"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-block rounded-full border border-gold/40 px-4 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-gold">
            Finance &amp; IT support for UK small businesses
          </p>
          <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">
            Finance and IT that finally make sense —{" "}
            <span className="text-gold">starting with a conversation</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/75 sm:text-lg">
            We&apos;re Veronica and Denis — a husband-and-wife team helping UK small
            businesses get their numbers clear and their systems working. We listen
            first, then build a plan with you and help you deliver it.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#approach"
              className="rounded-md bg-gold px-6 py-3 text-sm font-bold text-navy transition-colors hover:bg-gold-light"
            >
              Our Approach
            </a>
            <a
              href="#contact"
              className="rounded-md border border-white/35 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* ABOUT */}
        <section id="about" className="px-6 py-20">
          <div className="mx-auto grid max-w-[1140px] gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="text-3xl font-bold text-navy">
                A husband-and-wife team, not an agency.
              </h2>
              <GoldRule />
              <p className="mt-4 text-muted-foreground">
                FIT Business Support is run by two people who happen to be married:
                Veronica handles the finance side, Denis handles the IT side. You deal
                with us directly — no account managers, no handovers, no one learning
                your business from a briefing note.
              </p>
              <p className="mt-3 text-muted-foreground">
                Working as a couple means the two halves of your business talk to each
                other. When your reporting depends on a system, or a system change
                affects your numbers, we&apos;re already having that conversation over
                dinner.
              </p>
              <div className="mt-8 space-y-5">
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gold-pale text-xl">
                    <BarChart3 className="h-5 w-5 text-navy" aria-hidden />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy">Finance — wherever you are</h3>
                    <p className="text-sm text-muted-foreground">
                      Whether your books are behind or your cashflow needs clarity, we
                      meet your business where it is and build from there.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gold-pale text-xl">
                    <Laptop className="h-5 w-5 text-navy" aria-hidden />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy">IT — built around your needs</h3>
                    <p className="text-sm text-muted-foreground">
                      From ageing systems to security gaps, we find what&apos;s holding
                      your technology back and put a practical plan in place to fix it.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <aside className="rounded-2xl bg-navy p-8 text-white">
              <h3 className="text-xl font-semibold text-gold">Meet the team</h3>
              <p className="mt-2 text-sm text-white/70">
                Married for years, working together by choice — one business, two
                specialisms.
              </p>
              <div className="mt-6 space-y-5">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-lg font-bold text-navy">
                    VV
                  </div>
                  <div>
                    <h4 className="font-semibold">Veronica Vladiuc</h4>
                    <p className="text-xs uppercase tracking-wider text-gold">
                      Management Accountant
                    </p>
                    <p className="mt-1 text-sm text-white/65">
                      Financial health checks · Cashflow · Budgeting · VAT · Management
                      reporting
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-light text-lg font-bold text-gold">
                    DV
                  </div>
                  <div>
                    <h4 className="font-semibold">Denis Vladiuc</h4>
                    <p className="text-xs uppercase tracking-wider text-gold">
                      IT Specialist
                    </p>
                    <p className="mt-1 text-sm text-white/65">
                      IT assessments · Microsoft 365 · Networks · Cybersecurity ·
                      Automation
                    </p>
                  </div>
                </div>
              </div>
              <p className="mt-8 text-xs text-white/45">
                Based in the United Kingdom · Remote &amp; on-site
              </p>
            </aside>
          </div>
        </section>

        {/* APPROACH */}
        <section id="approach" className="bg-offwhite px-6 py-20">
          <div className="mx-auto max-w-[1140px]">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-navy">Our Approach</h2>
              <GoldRule center />
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Every business is different. So instead of selling you a solution, we
                help you find one.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  n: "01",
                  icon: Search,
                  title: "Discover",
                  label: "Understanding your business",
                  body: "We begin with an open conversation — no agenda, no pitch. We map your current situation across finance and IT and identify where the real opportunities are.",
                  tags: ["Financial health check", "IT systems review", "Process mapping"],
                },
                {
                  n: "02",
                  icon: ClipboardList,
                  title: "Plan",
                  label: "Co-creating your solution",
                  body: "Together we turn what we've found into a clear, prioritised plan. No generic templates — a practical roadmap built around your goals and your capacity for change.",
                  tags: ["Prioritised roadmap", "Finance strategy", "Clear milestones"],
                },
                {
                  n: "03",
                  icon: Handshake,
                  title: "Implement & Support",
                  label: "Making it happen with your team",
                  body: "We work alongside your team to bring the plan to life, and stay available afterwards for coaching, monitoring or long-term support.",
                  tags: ["Hands-on delivery", "Team coaching", "Ongoing support"],
                },
              ].map((p) => (
                <article
                  key={p.n}
                  className="rounded-2xl border border-border bg-card p-7 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p.icon className="h-7 w-7 text-gold" aria-hidden />
                    <span className="text-2xl font-extrabold text-gold/60">{p.n}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-navy">{p.title}</h3>
                  <p className="text-xs uppercase tracking-wider text-gold">{p.label}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{p.body}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-gold-pale px-3 py-1 text-xs font-medium text-navy"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <p className="mx-auto mt-10 max-w-3xl rounded-xl border border-border bg-card p-5 text-center text-sm text-muted-foreground">
              Our expertise spans{" "}
              <strong className="text-navy">
                bookkeeping, management accounts, cashflow, VAT and financial analysis
              </strong>{" "}
              on the finance side, and{" "}
              <strong className="text-navy">
                Microsoft 365, Azure, networks, cybersecurity and automation
              </strong>{" "}
              on the IT side.
            </p>
          </div>
        </section>

        {/* OUTCOMES */}
        <section id="outcomes" className="px-6 py-20">
          <div className="mx-auto max-w-[1140px]">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-navy">What this looks like in practice</h2>
              <GoldRule center />
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Concrete examples of the kind of change we work towards with a small
                business.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {[
                {
                  before: "Month-end takes a week and the numbers arrive too late to act on.",
                  after:
                    "A management pack that lands within five working days, with the three figures you actually decide on at the top.",
                },
                {
                  before: "You don't know what your cash position will be next month.",
                  after:
                    "A rolling 13-week cashflow forecast you update in minutes, so you see a squeeze coming weeks ahead.",
                },
                {
                  before: "VAT returns are a scramble, and mistakes get found afterwards.",
                  after:
                    "A clean quarterly routine with checks built in — filed on time, no last-minute surprises.",
                },
                {
                  before: "Files live on an old server, and nobody is sure what's backed up.",
                  after:
                    "Everything on SharePoint with versioning, tested restores, and one place your team knows to look.",
                },
                {
                  before: "Staff share passwords and logins outlive the people who left.",
                  after:
                    "Microsoft 365 with MFA, a documented joiner/leaver process, and access removed the day someone leaves.",
                },
                {
                  before: "The same report is rebuilt by hand every single week.",
                  after:
                    "An automated report that emails itself to the right people every Monday morning.",
                },
              ].map((o) => (
                <article
                  key={o.before}
                  className="rounded-2xl border border-border bg-card p-6 shadow-sm"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Today
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{o.before}</p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-gold">
                    After working together
                  </p>
                  <p className="mt-1 text-sm font-medium text-navy">{o.after}</p>
                </article>
              ))}
            </div>
            <p className="mt-8 text-center text-xs text-muted-foreground">
              Illustrative outcomes based on the work we do — not client results. We
              agree what success looks like with you before we start.
            </p>
          </div>
        </section>

        {/* TEAM EXTENSION */}
        <section className="bg-navy px-6 py-20 text-white">
          <div className="mx-auto grid max-w-[1140px] gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold">Already know what you need?</h2>
              <div className="mt-3 h-[3px] rounded-full bg-gold" style={{ width: 60 }} />
              <p className="mt-5 text-white/75">
                Our coaching approach isn&apos;t the only way we work. Sometimes the
                discovery is already done — you know the problem, you have a plan, and
                you simply need the right people to deliver it.
              </p>
              <p className="mt-3 text-white/75">
                In those cases we step in as an extension of your existing team: the
                finance or IT expertise your project needs, working within your
                structure, without a permanent hire or a long onboarding.
              </p>
              <a
                href="#contact"
                className="mt-6 inline-block text-sm font-semibold text-gold hover:text-gold-light"
              >
                Talk to us about your project →
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  i: Network, t: "Network infrastructure upgrade",
                  d: "Your team has scoped the work. We deliver the upgrade and hand it back — documented and running.",
                },
                {
                  i: BarChart3, t: "Finance process improvement",
                  d: "You've identified gaps in reporting or controls. We embed alongside your finance team and work through them.",
                },
                {
                  i: Search, t: "Recurring audit concerns",
                  d: "If the same issues keep surfacing, we investigate the root causes and put the right processes in place.",
                },
                {
                  i: Zap, t: "Automation & systems projects",
                  d: "Active Directory to Entra ID, file shares to SharePoint, scheduled reporting — delivered cleanly.",
                },
              ].map((s) => (
                <div
                  key={s.t}
                  className="rounded-xl border border-white/10 bg-white/5 p-5"
                >
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-gold"><s.i className="h-4 w-4" aria-hidden />{s.t}</h3>
                  <p className="mt-2 text-sm text-white/70">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY US */}
        <section id="why-us" className="px-6 py-20">
          <div className="mx-auto max-w-[1140px]">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-navy">Why work with us</h2>
              <GoldRule center />
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                We&apos;re not consultants who parachute in with a playbook. We&apos;re
                two people who work alongside you.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  i: Ear,
                  t: "We listen first",
                  d: "Every engagement starts with understanding your business — not pitching our services.",
                },
                {
                  i: Heart,
                  t: "One team, two specialisms",
                  d: "Finance and IT under one roof, run by two people who talk to each other every day.",
                },
                {
                  i: Ruler,
                  t: "Shaped around you",
                  d: "We fit our expertise to your business, not your business to a package.",
                },
                {
                  i: Rocket,
                  t: "Built for the long term",
                  d: "We build solutions that last and stay involved for as long as you need us.",
                },
                {
                  i: MessageCircle,
                  t: "Plain-language advice",
                  d: "No jargon. You'll always understand exactly what we're doing and why.",
                },
                {
                  i: Handshake,
                  t: "You deal with the owners",
                  d: "The people you meet are the people doing the work. Nothing gets passed on.",
                },
              ].map((c) => (
                <article
                  key={c.t}
                  className="rounded-2xl border border-border bg-card p-6 shadow-sm"
                >
                  <c.i className="h-7 w-7 text-gold" aria-hidden />
                  <h3 className="mt-3 font-bold text-navy">{c.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW WE WORK */}
        <section className="bg-offwhite px-6 py-20">
          <div className="mx-auto max-w-[1140px]">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-navy">How we work</h2>
              <GoldRule center />
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                From first conversation to long-term improvement.
              </p>
            </div>
            <ol className="mt-12 grid gap-6 md:grid-cols-4">
              {[
                ["1", "First conversation", "A free, open conversation to understand your business — no agenda, no obligation."],
                ["2", "Deep dive", "We map finance and IT in detail with your team, identifying gaps and opportunities."],
                ["3", "Joint plan", "We co-create a prioritised roadmap — transparent, practical, owned by both sides."],
                ["4", "Deliver & coach", "We implement alongside your team and support you for as long as it takes."],
              ].map(([n, t, d]) => (
                <li key={n} className="text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-navy text-lg font-extrabold text-gold">
                    {n}
                  </div>
                  <h3 className="mt-4 font-semibold text-navy">{t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* WHAT IT COSTS */}
        <section id="costs" className="px-6 py-20">
          <div className="mx-auto max-w-[1140px]">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-navy">What it costs</h2>
              <GoldRule center />
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                We don&apos;t publish a price list, because no two businesses need the
                same thing. What we charge is worked out from what we find.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  k: "No obligation",
                  t: "The first conversation is free",
                  d: "Free advice and a free quote. Nothing to sign, nothing to commit to — just an honest look at where your business stands.",
                },
                {
                  k: "No guesswork",
                  t: "Priced from what we find",
                  d: "Across the initial and follow-up calls we learn the size of the job: the systems involved, the state of the books, and how much you want us to handle.",
                },
                {
                  k: "No surprises",
                  t: "Agreed before work starts",
                  d: "You get a written plan with the cost agreed up front. No packages, no hourly surprises, no invoice you didn't expect.",
                },
              ].map((c) => (
                <article
                  key={c.t}
                  className="rounded-2xl border border-border bg-card p-7 text-center shadow-sm"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">
                    {c.k}
                  </p>
                  <h3 className="mt-3 font-bold text-navy">{c.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
                </article>
              ))}
            </div>
            <p className="mx-auto mt-8 max-w-2xl rounded-xl border border-gold/40 bg-gold-pale/40 p-4 text-center text-sm font-medium text-navy">
              Fees are calculated from the discoveries made during the initial and
              follow-up calls — so the quote reflects your business, not a package.
            </p>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="bg-offwhite px-6 py-20">
          <div className="mx-auto max-w-[1140px] text-center">
            <h2 className="text-3xl font-bold text-navy">Get in touch</h2>
            <GoldRule center />
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Ready to find out what&apos;s really holding your business back? Email us and
              we&apos;ll arrange a first conversation — free advice, free quotes, no obligation.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { Icon: Mail, label: "Email", value: "hello@fitbss.com", href: "mailto:hello@fitbss.com" },
                { Icon: MapPin, label: "Location", value: "United Kingdom — remote & on-site", href: null },
                { Icon: Clock, label: "Hours", value: "Monday – Friday, 9:00am – 5:30pm", href: null },
              ].map(({ Icon, label, value, href }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-border bg-card p-6"
                >
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-gold-pale text-xl">
                    <Icon className="h-5 w-5 text-navy" aria-hidden />
                  </div>
                  <h3 className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {label}
                  </h3>
                  {href ? (
                    <a
                      href={href}
                      className="mt-1 block text-sm font-medium text-navy hover:text-gold"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-medium text-navy">{value}</p>
                  )}
                </div>
              ))}
            </div>
            <a
              href="mailto:hello@fitbss.com"
              className="mt-10 inline-block rounded-md bg-navy px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-mid"
            >
              Email us
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-navy px-6 py-12 text-white/60">
        <div className="mx-auto grid max-w-[1140px] gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="inline-block rounded-md bg-gold px-3 py-1 text-lg font-extrabold tracking-wider text-navy">
              FIT
            </span>
            <p className="mt-3 text-sm">
              Finance &amp; IT business support, run by Veronica and Denis Vladiuc.
              Helping UK small businesses run smarter, safer and more efficiently.
            </p>
          </div>
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">
              Finance
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Financial health checks</li>
              <li>Cashflow &amp; budgeting</li>
              <li>Management reporting</li>
              <li>VAT &amp; compliance</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">
              IT
            </h3>
            <ul className="space-y-2 text-sm">
              <li>IT systems review</li>
              <li>Microsoft 365 &amp; cloud</li>
              <li>Cybersecurity</li>
              <li>Business automation</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="space-y-2 text-sm">
              {[...NAV, { href: "#contact", label: "Contact" }].map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="hover:text-gold">
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/privacy" className="hover:text-gold">
                  Privacy notice
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-[1140px] border-t border-white/10 pt-6 text-xs">
          © {new Date().getFullYear()} FIT Business Support LLP · Registered in England & Wales, company no. OC461767 · Registered office: 26 Woodlands Road, Sittingbourne, Kent, ME10 4SP. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
