import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "Privacy notice — FIT Business Support";
const DESC =
  "How FIT Business Support LLP handles the personal information you send us by email.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://fitbss.com/privacy" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://fitbss.com/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background px-6 py-16">
      <article className="mx-auto max-w-2xl space-y-6 text-muted-foreground">
        <Link to="/" className="text-sm font-semibold text-gold hover:text-gold-light">
          ← Back to FIT Business Support
        </Link>
        <h1 className="text-3xl font-bold text-navy">Privacy notice</h1>
        <p>
          FIT Business Support LLP (registered in England &amp; Wales, company no.
          OC461767) is responsible for the personal information described here. We keep
          this simple: this website has no contact forms, no accounts and no
          advertising trackers.
        </p>
        <h2 className="text-xl font-semibold text-navy">What we collect</h2>
        <p>
          Only what you choose to send us when you email{" "}
          <a href="mailto:hello@fitbss.com" className="text-navy underline">
            hello@fitbss.com
          </a>
          — usually your name, email address, business details and whatever you tell us
          about your situation.
        </p>
        <h2 className="text-xl font-semibold text-navy">Why we use it</h2>
        <p>
          To reply to your enquiry, arrange a first conversation and, if you ask us to,
          prepare a quote. Our lawful basis is our legitimate interest in responding to
          you, or taking steps at your request before entering into a contract.
        </p>
        <h2 className="text-xl font-semibold text-navy">Who sees it</h2>
        <p>
          Only Veronica and Denis. We don&apos;t sell or share your details. Our email
          provider stores messages on our behalf.
        </p>
        <h2 className="text-xl font-semibold text-navy">How long we keep it</h2>
        <p>
          If we don&apos;t end up working together, we delete enquiry emails within 12
          months. If you become a client, we keep records for as long as the law
          requires.
        </p>
        <h2 className="text-xl font-semibold text-navy">Your rights</h2>
        <p>
          You can ask to see, correct or delete the information we hold about you by
          emailing us. If you&apos;re unhappy with how we&apos;ve handled it, you can
          complain to the Information Commissioner&apos;s Office (ico.org.uk).
        </p>
        <p className="text-sm">Last updated: November 2026</p>
      </article>
    </main>
  );
}
