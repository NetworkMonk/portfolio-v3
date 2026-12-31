import Image from "next/image";
import Link from "next/link";
import MiniGame from "@/components/home/MiniGame";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import PlayLink from "@/components/site/PlayLink";
import { games } from "@/config/games";
import { email, hireUrl, siteUrl, socialLinks } from "@/config/site";

const builds = [
  {
    name: "nflo",
    about: "A calm place to manage work, made for neurodivergent solo contractors.",
    href: "https://nflo.app/",
  },
  {
    name: "Family Board",
    about: "The whole household’s week on a tablet in the kitchen.",
    href: "https://familyboard.app/",
  },
  {
    name: "Simple MFA",
    about: "Two-factor login for BigCommerce shops.",
    href: "https://simplemfa.app/",
  },
  {
    name: "PC and Console Repairs",
    about: "Post your broken console or PC, get it back working.",
    href: "https://pcandconsolerepairs.co.uk/",
  },
  {
    name: "Photography",
    about: "Pictures I’ve taken, with as few words as possible.",
    href: "https://www.jamesplantphotography.co.uk/",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "James Plant",
  url: siteUrl,
  jobTitle: "Developer",
  address: {
    "@type": "PostalAddress",
    addressRegion: "Essex",
    addressCountry: "GB",
  },
  sameAs: socialLinks.map(({ href }) => href),
};

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Header
        links={[
          { href: "#games", label: "Games" },
          { href: "#builds", label: "Other builds" },
          { href: "#about", label: "About" },
        ]}
      />

      <main>
        <MiniGame />

        <section
          id="games"
          className="flex flex-wrap items-center gap-x-16 gap-y-10 px-gutter pb-28 pt-14"
        >
          <Image
            src="/img/games/orbital.jpg"
            alt="Orbital Warfare mid-round: four coloured shots curving around an orange star and a ringed planet"
            width={1211}
            height={908}
            sizes="(min-width: 1024px) 55vw, 90vw"
            className="aspect-[1211/908] w-full min-w-0 flex-[3_1_480px] border border-orbital-line object-cover"
          />
          <div className="flex min-w-0 flex-[2_1_340px] flex-col items-start gap-5">
            <h2 className="text-[clamp(44px,5vw,72px)] font-extrabold leading-none tracking-[-0.02em] text-white">
              Orbital Warfare
            </h2>
            <p>
              Four platforms, last one standing wins. Every map is a new star
              system, some with two stars. Everyone fires at once, and nothing
              shows you where your shot will go.
            </p>
            <p>
              Play friends or bots in your browser. It’s free and there’s no
              sign-up.
            </p>
            <p className="text-orbital-muted">
              I designed and directed it. The code, visuals and sound were made
              with Claude.
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <PlayLink
                game={games.orbitalWarfare}
                from="home"
                className="cut-corners inline-flex min-h-[56px] items-center bg-orbital-action px-7 font-bold text-orbital"
              >
                Play Orbital Warfare
              </PlayLink>
              <Link
                href={games.orbitalWarfare.page}
                className="py-3 font-medium text-white underline"
              >
                Trick shots and how I made it
              </Link>
            </div>
          </div>
        </section>

        <section className="flex flex-wrap items-center gap-x-16 gap-y-10 bg-blossom px-gutter py-24 text-blossom-text">
          <div className="flex min-w-0 flex-[2_1_340px] flex-col items-start gap-5">
            <h2 className="text-[clamp(44px,5vw,72px)] font-extrabold leading-none tracking-[-0.02em] text-white">
              The Last Blossom
            </h2>
            <p>
              Your sister has sent you a letter, the rain has got to it, and
              nobody in her village will admit to having seen her.
            </p>
            <p>
              It’s a text adventure, like the first games I wrote in BASIC. Type
              what you want to do, or tap the underlined words on a phone. It
              takes ten to fifteen minutes.
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <PlayLink
                game={games.lastBlossom}
                from="home"
                className="inline-flex min-h-[56px] items-center bg-blossom-action px-7 font-bold text-blossom"
              >
                Play The Last Blossom
              </PlayLink>
              <Link
                href={games.lastBlossom.page}
                className="py-3 font-medium text-white underline"
              >
                Try the opening and see how I made it
              </Link>
            </div>
          </div>
          <Image
            src="/img/games/last-blossom.png"
            alt="The Last Blossom: large pixel lettering describes a station platform at night, with pink petals falling behind the words"
            width={960}
            height={720}
            sizes="(min-width: 1024px) 55vw, 90vw"
            className="aspect-[4/3] w-full min-w-0 flex-[3_1_480px] border border-blossom-line object-cover"
          />
        </section>

        <section className="focus-dark bg-drive text-drive-text">
          <Image
            src="/img/games/drive.jpg"
            alt="DRIVE: a small green 4x4 parked by a campfire in a low-poly forest clearing"
            width={1280}
            height={688}
            sizes="100vw"
            className="aspect-[1280/688] min-h-[380px] w-full object-cover"
          />
          <div className="flex flex-wrap items-start justify-between gap-x-16 gap-y-6 px-gutter pb-[72px] pt-14">
            <h2 className="flex-[1_1_300px] text-[clamp(72px,11vw,168px)] font-extrabold leading-[0.85] tracking-[-0.04em]">
              DRIVE
            </h2>
            <div className="flex max-w-[520px] flex-[1_1_340px] flex-col items-start gap-5">
              <p className="text-[22px]">
                My CV as a driving game. Take the 4x4 around the course and pass
                the milestones of my career on the way. Made in Unity.
              </p>
              <PlayLink
                game={games.drive}
                from="home"
                className="inline-flex min-h-[56px] items-center rounded-md bg-drive-action px-7 font-bold text-white"
              >
                Play DRIVE
              </PlayLink>
            </div>
          </div>
        </section>

        <section className="flex flex-wrap items-end gap-x-16 gap-y-6 overflow-hidden bg-sim px-gutter pt-[72px] text-sim-text">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5 self-center pb-[72px]">
            <h2 className="text-[clamp(44px,5vw,72px)] font-extrabold leading-none tracking-[-0.02em] text-white">
              Next, a spaceflight sim
            </h2>
            <p className="max-w-[22em] text-[22px]">
              Build a ship, fly it around a real-scale solar system, and bring up
              to three friends. It doesn’t have a name yet.
            </p>
          </div>
          <svg
            viewBox="0 0 700 440"
            aria-hidden="true"
            className="block h-auto min-w-0 flex-[1_1_480px] overflow-visible"
          >
            <circle cx="370" cy="620" r="390" fill="#2a539b" />
            <circle
              cx="370"
              cy="620"
              r="404"
              fill="none"
              stroke="#7ea6ea"
              strokeWidth="2"
            />
            <path
              d="M-60 440A466 466 0 0 1 800 440"
              fill="none"
              stroke="#a9c5f5"
              strokeWidth="2"
              strokeDasharray="9 8"
            />
            <g
              transform="translate(211 182) rotate(-20)"
              fill="#17305c"
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinejoin="round"
            >
              <path d="M-14 -10v-44h24v44M-14 10v44h24v-44M-14 -32h24M-14 32h24" />
              <path d="M-42 -12h64l26 12l-26 12h-64zM-42 -8l-16 -8v32l16 -8M4 -12v24" />
            </g>
          </svg>
        </section>

        <section
          id="builds"
          className="focus-dark bg-builds px-gutter py-24 text-ink"
        >
          <h2 className="mb-8 text-[clamp(36px,4vw,56px)] font-extrabold leading-[1.05] tracking-[-0.02em]">
            Other things I’ve built
          </h2>
          <div className="border-t-2 border-ink">
            {builds.map(({ name, about, href }) => (
              <a
                key={name}
                href={href}
                className="flex flex-wrap items-baseline gap-x-10 gap-y-1 border-b border-builds-line px-2 py-[22px] hover:bg-builds-hover"
              >
                <span className="flex-[1_1_280px] text-[28px] font-bold leading-[1.2]">
                  {name}
                </span>
                <span className="flex-[2_1_320px]">{about}</span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <div className="focus-dark bg-white px-gutter pb-[72px] pt-24 text-ink">
        <section id="about" className="flex flex-wrap gap-x-20 gap-y-8">
          <h2 className="min-w-0 flex-[3_1_420px] text-[clamp(34px,3.8vw,54px)] font-bold leading-[1.12] tracking-[-0.02em]">
            I started out making indie games, spent 20 years building for the
            web, and now I’m making games again.
          </h2>
          <div className="flex min-w-0 flex-[2_1_340px] flex-col gap-5">
            <p>
              I’m James, a developer in Essex. By day I run The Bearded
              Developer, where I look after online shops and the systems behind
              them.
            </p>
            <p>
              <a href={hireUrl} className="font-bold underline">
                Hire me for e-commerce and integrations
              </a>
            </p>
            <p>
              <a href={`mailto:${email}`} className="font-bold underline">
                Email me about games
              </a>
            </p>
          </div>
        </section>
        <Footer className="mt-[88px]" />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
