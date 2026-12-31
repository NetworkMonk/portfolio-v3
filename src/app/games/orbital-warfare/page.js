import GameHero from "@/components/game/GameHero";
import HowIMadeIt from "@/components/game/HowIMadeIt";
import HowItPlays from "@/components/game/HowItPlays";
import SignupForm from "@/components/game/SignupForm";
import TrickShots from "@/components/game/TrickShots";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import PlayLink from "@/components/site/PlayLink";
import { games, orbitalMapUrl } from "@/config/games";
import { siteUrl } from "@/config/site";

const game = games.orbitalWarfare;

const summary =
  "Turn-based artillery in orbit. Bend your shots around planets and be the last platform standing. Play friends or bots in your browser, free, with no sign-up.";

export const metadata = {
  title: "Orbital Warfare, a free browser artillery game by James Plant",
  description: summary,
};

const rules = [
  {
    lead: "Everyone fires at once.",
    text: "Four platforms start with 100 health each. Pick a weapon, set your angle and power, and all the shots launch together.",
  },
  {
    lead: "There’s no aiming line.",
    text: "You’ll miss at first. Your last few shots leave trails on the map, and you use them to correct the next one.",
  },
  {
    lead: "You can run, twice.",
    text: "If someone finds your range, burn along your orbit before their shot arrives. It costs you your turn.",
  },
  {
    lead: "Every map is different.",
    text: "Star systems are rolled at random, some with two stars pulling at once. The game test-fires each one so nobody gets an unfair start.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  name: game.name,
  description: summary,
  url: game.url,
  mainEntityOfPage: `${siteUrl}${game.page}`,
  image: `${siteUrl}/img/games/hit.jpg`,
  genre: "Turn-based artillery",
  gamePlatform: "Web browser",
  operatingSystem: "Any",
  applicationCategory: "Game",
  playMode: ["SinglePlayer", "MultiPlayer"],
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
  author: { "@type": "Person", name: "James Plant", url: siteUrl },
};

export default function OrbitalWarfare() {
  return (
    <div className="overflow-hidden">
      <Header links={[{ href: "/#games", label: "All games" }]} />

      <main>
        <GameHero
          game={game}
          summary={summary}
          image={{
            src: "/img/games/hit.jpg",
            alt: "A blue shot curves in from the lower left and explodes on a platform beside a huge orange star, taking off 33 health",
            width: 1280,
            height: 658,
          }}
        />

        <TrickShots />

        <HowItPlays title="How a match goes" rules={rules} />

        <HowIMadeIt
          image={{
            src: "/img/games/two-stars.jpg",
            alt: "A blue shot snakes between a red star and an orange star, then splits into three pieces around Bot 1",
            width: 1360,
            height: 1020,
          }}
          caption={
            <>
              Between two stars and onto Bot 1.{" "}
              <PlayLink
                game={game}
                href={orbitalMapUrl(16)}
                from="two_star_map"
                className="font-bold text-white underline"
              >
                Open this map
              </PlayLink>{" "}
              and fire a Cluster at 209°, 30% power.
            </>
          }
        >
          <p>
            When I was young, I loved playing turn-based games with friends on
            the same machine. I also love space games built around real physics.
            Orbital Warfare is the two put together.
          </p>
          <p>
            It’s simple to get into. But curving a shot through a system with two
            stars, and landing it, is incredibly fun.
          </p>
          <p className="text-orbital-muted">
            I designed and directed it. Claude, an AI model, made the code,
            visuals and sound to my direction. There’s no game engine underneath:
            your browser works out every shot 120 times a second.
          </p>
        </HowIMadeIt>

        <SignupForm />
      </main>

      <div className="focus-dark bg-drive px-gutter pb-7 pt-16 text-drive-text">
        <section className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <div className="min-w-0 flex-[1_1_380px]">
            <p className="mb-2 text-[22px]">
              Also by me, my CV as a driving game
            </p>
            <h2 className="text-[clamp(72px,11vw,168px)] font-extrabold leading-[0.85] tracking-[-0.04em]">
              DRIVE
            </h2>
          </div>
          <PlayLink
            game={games.drive}
            from="orbital_warfare_page"
            className="inline-flex min-h-[56px] items-center rounded-md bg-drive-action px-7 font-bold text-white"
          >
            Play DRIVE
          </PlayLink>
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
