import Image from "next/image";
import PlayLink from "@/components/site/PlayLink";

export default function GameHero({ game, image, summary }) {
  return (
    <section>
      <div className="relative">
        <Image
          {...image}
          alt={image.alt}
          sizes="100vw"
          preload
          className="aspect-[1280/658] min-h-[340px] w-full object-cover object-[55%_50%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-b from-transparent to-orbital"
        />
      </div>
      <div className="relative -mt-[clamp(28px,5vw,84px)] px-gutter pb-24">
        <h1 className="text-[clamp(60px,11.6vw,176px)] font-extrabold leading-[0.9] tracking-[-0.035em] text-white">
          {game.name}
        </h1>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <p className="max-w-[27em] flex-[1_1_420px] text-[24px] leading-[1.45]">
            {summary}
          </p>
          <PlayLink
            game={game}
            from="game_page"
            className="cut-corners inline-flex min-h-[72px] items-center bg-orbital-action px-12 text-[26px] font-extrabold text-orbital [--cut:12px]"
          >
            Play now
          </PlayLink>
        </div>
      </div>
    </section>
  );
}
