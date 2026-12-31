import CookieSettingsButton from "@/components/cookie-consent/CookieSettingsButton";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import { email } from "@/config/site";

export const metadata = {
  title: "Privacy | James Plant",
  description:
    "What jamesplant.me does with your email address and analytics data, and how to change your mind.",
};

function Part({ title, children }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-[32px] font-bold leading-tight tracking-[-0.01em]">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function Privacy() {
  const emailLink = (
    <a href={`mailto:${email}`} className="font-bold underline">
      {email}
    </a>
  );

  return (
    <div className="overflow-hidden">
      <Header links={[{ href: "/#games", label: "All games" }]} />

      <div className="focus-dark bg-white px-gutter pb-[72px] pt-24 text-ink">
        <main className="flex max-w-[36em] flex-col gap-12">
          <div className="flex flex-col gap-4">
            <h1 className="text-[clamp(44px,5vw,72px)] font-extrabold leading-none tracking-[-0.02em]">
              Privacy
            </h1>
            <p>
              This site is run by me, James Plant, and I’m responsible for the
              data it collects. If you have a question about it, email{" "}
              {emailLink}.
            </p>
            <p>Last updated 30 December 2026.</p>
          </div>

          <Part title="If you sign up for emails">
            <p>
              I keep your email address so I can tell you about new games and
              early builds. I don’t use it for anything else, and I don’t sell it
              or pass it on for anyone else’s marketing.
            </p>
            <p>
              You’re only added once you click the link in the confirmation email.
              The list is stored and sent with Zoho Campaigns.
            </p>
            <p>
              Every email has an unsubscribe link. I keep your address until you
              unsubscribe or ask me to delete it.
            </p>
          </Part>

          <Part title="Analytics and cookies">
            <p>
              If you allow analytics cookies, Google Analytics and Microsoft
              Clarity show me which pages people visit and how they use them,
              including the mini game. They’re loaded through Google Tag Manager.
            </p>
            <p>
              If you say no, they don’t set analytics cookies. Google may still
              receive a basic signal that a page was opened, without a cookie.
            </p>
            <p>
              One cookie, called cookie_consent, remembers your choice for a
              year.
            </p>
            <p>
              <CookieSettingsButton className="font-bold underline" />
            </p>
          </Part>

          <Part title="Hosting and the games">
            <p>
              The site is hosted by Vercel and protected by Cloudflare. Like any
              web host, they handle details such as your IP address to deliver
              pages and block abuse.
            </p>
            <p>The games run on their own addresses, separate from this page.</p>
          </Part>

          <Part title="Your rights">
            <p>
              I rely on your consent for emails and analytics cookies, and you can
              withdraw it at any time. You can also ask for a copy of your data,
              or ask me to correct or delete it. Email {emailLink}.
            </p>
            <p>
              If you’re unhappy with how I’ve handled your data, you can complain
              to the{" "}
              <a
                href="https://ico.org.uk/make-a-complaint/"
                className="font-bold underline"
              >
                Information Commissioner’s Office
              </a>
              .
            </p>
          </Part>
        </main>
        <Footer className="mt-[88px]" />
      </div>
    </div>
  );
}
