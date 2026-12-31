import { VT323 } from "next/font/google";
import Link from "next/link";
import GameHero from "@/components/game/GameHero";
import HowIMadeIt from "@/components/game/HowIMadeIt";
import HowItPlays from "@/components/game/HowItPlays";
import OpeningScene from "@/components/game/OpeningScene";
import SignupForm from "@/components/game/SignupForm";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import PlayLink from "@/components/site/PlayLink";
import { games } from "@/config/games";
import { siteUrl } from "@/config/site";

const game = games.lastBlossom;

// The game's own typeface, for the parts of this page that show the game.
const vt323 = VT323({ subsets: ["latin"], weight: "400", display: "swap" });

const summary =
  "A short mystery you play by typing. Your sister has sent you a letter, the rain has got to it, and nobody in her village will admit to having seen her.";

export const metadata = {
  title: "The Last Blossom, a free text adventure by James Plant",
  description: `${summary} Free in your browser.`,
};

const rules = [
  {
    lead: "You type what you want to do.",
    text: "Look at the train, read the letter, go north. On a phone, you can tap the underlined words instead.",
  },
  {
    lead: "It’s fair about typing.",
    text: "It fixes a slip when there’s only one thing you could have meant, and asks when there are two. If you’re stuck, type HINT for a nudge.",
  },
  {
    lead: "It’s made to be calm.",
    text: "Words fade in a letter at a time, blossom falls behind them, and the music is composed as you play.",
  },
  {
    lead: "It takes ten to fifteen minutes.",
    text: "It saves as you go, so you can stop and come back. There’s nothing to install and no sign-up.",
  },
];

const storyFile = `"lamp": {
  "names": ["lamp", "moths"],
  "description": "Moths have found it, whatever the weather."
},
"rails": {
  "names": ["rails", "tracks"],
  "description": "They go on south without you."
}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  name: game.name,
  description: summary,
  url: game.url,
  mainEntityOfPage: `${siteUrl}${game.page}`,
  image: `${siteUrl}/img/games/last-blossom-hero.png`,
  genre: "Text adventure",
  gamePlatform: "Web browser",
  operatingSystem: "Any",
  applicationCategory: "Game",
  playMode: "SinglePlayer",
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
  author: { "@type": "Person", name: "James Plant", url: siteUrl },
};

export default function LastBlossom() {
  return (
    <div className="overflow-hidden bg-blossom text-blossom-text">
      <Header links={[{ href: "/#games", label: "All games" }]} />

      <main>
        <GameHero
          game={game}
          summary={`${summary} Free, in your browser.`}
          image={{
            src: "/img/games/last-blossom-hero.png",
            alt: "A pink blossom tree in pixel art, alone on a dark hill at dusk with petals falling",
            width: 2560,
            height: 1316,
          }}
          fadeClassName="to-blossom"
          buttonClassName="bg-blossom-action text-blossom"
        />

        <OpeningScene fontClassName={vt323.className} />

        <HowItPlays
          title="How it plays"
          rules={rules}
          className="bg-blossom-text text-blossom"
        />

        <HowIMadeIt
          media={
            <pre
              tabIndex={0}
              aria-label="Part of the story file"
              className={`${vt323.className} overflow-x-auto whitespace-pre-wrap border border-blossom-line bg-[#150f1e] p-5 text-[22px] leading-[1.4] sm:p-10 sm:text-[26px]`}
            >
              {storyFile}
            </pre>
          }
          caption={
            <>
              Two things on the platform, as they’re written in the story file.{" "}
              <a
                href="https://github.com/NetworkMonk/text-game-engine/blob/main/docs/writing-stories.md"
                className="font-bold text-white underline"
              >
                Write your own story
              </a>
            </>
          }
        >
          <p>
            The first games I wrote were text adventures in BASIC: a description
            of where you are, some things to look at, and a few ways out. This is
            that idea again, on a better screen.
          </p>
          <p>
            It runs on an engine built for it. A story is one file of rooms,
            things, people and rules, so you can write your own without any code
            and open it from the title screen.
          </p>
          <p className="text-blossom-muted">
            I designed and directed it, and made it with Claude, an AI model.
          </p>
        </HowIMadeIt>

        <SignupForm className="bg-blossom-action" />
      </main>

      <div className="bg-orbital px-gutter pb-7 pt-16 text-orbital-text">
        <section className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <div className="min-w-0 flex-[1_1_380px]">
            <p className="mb-2 text-[22px]">Also by me, artillery in orbit</p>
            <h2 className="text-[clamp(52px,8vw,120px)] font-extrabold leading-[0.9] tracking-[-0.035em] text-white">
              Orbital Warfare
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <PlayLink
              game={games.orbitalWarfare}
              from="last_blossom_page"
              className="cut-corners inline-flex min-h-[56px] items-center bg-orbital-action px-7 font-bold text-orbital"
            >
              Play Orbital Warfare
            </PlayLink>
            <Link
              href={games.orbitalWarfare.page}
              className="py-3 font-medium text-white underline"
            >
              See the trick shots
            </Link>
          </div>
        </section>
        <Footer className="mt-16" />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
