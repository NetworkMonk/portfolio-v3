"use client";

import { useState } from "react";
import PlayLink from "@/components/site/PlayLink";
import { games, orbitalMapUrl } from "@/config/games";
import { trickShots, trickShotSeed } from "@/content/trickShots";
import { track } from "@/lib/track";

const PLATFORM = "M-32 -8h20v16h-20zM12 -8h20v16h-20zM-9 -9h18v18h-18z";

export default function TrickShots() {
  const [shot, setShot] = useState(trickShots[0]);
  const [landed, setLanded] = useState(true);
  const [run, setRun] = useState(0);

  const choose = (next) => {
    setShot(next);
    setRun(run + 1);
    setLanded(matchMedia("(prefers-reduced-motion: reduce)").matches);
    track("trick_shot_select", { shot: next.id });
  };

  return (
    <section className="px-gutter pb-28 pt-6">
      <div className="mb-10 flex max-w-[760px] flex-col gap-4">
        <h2 className="text-[clamp(44px,5vw,72px)] font-extrabold leading-none tracking-[-0.02em] text-white">
          Four trick shots to steal
        </h2>
        <p className="text-[22px]">
          These paths come from the game’s own physics. Open the same map, start
          with these numbers, and they’ll land.
        </p>
      </div>
      <div
        role="group"
        aria-label="Choose a weapon"
        className="mb-7 flex flex-wrap gap-2.5"
      >
        {trickShots.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item === shot}
            onClick={() => choose(item)}
            className={`min-h-[52px] border-2 border-orbital-action px-5 font-bold sm:px-7 ${
              item === shot
                ? "bg-orbital-action text-orbital"
                : "bg-orbital text-orbital-text"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-start gap-x-14 gap-y-8">
        <svg
          viewBox="-760 -580 1410 1130"
          role="img"
          aria-label={shot.alt}
          className="block h-auto w-full min-w-0 flex-[3_1_540px] bg-[#050a12]"
        >
          <defs>
            <radialGradient id="sunglow">
              <stop offset="0.3" stopColor="#e8752a" stopOpacity="0.5" />
              <stop offset="1" stopColor="#e8752a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g fill="none" stroke="#4a6473" strokeWidth="2" strokeDasharray="10 10">
            <circle r="171" />
            <circle r="377" />
            <circle r="558" />
            <circle r="764" />
            <circle cx="117" cy="358" r="56" />
            <circle cx="473" cy="-296" r="59" />
            <circle cx="-631" cy="-431" r="104" />
          </g>
          <circle r="215" fill="url(#sunglow)" />
          <circle r="75" fill="#5a2208" stroke="#ff9d4d" strokeWidth="4" />
          <path
            d="M-48 -8C-40 -44 6 -58 34 -36S50 30 18 42S-56 28 -48 -8ZM-26 -4C-20 -26 8 -34 20 -18S24 16 6 20S-32 18 -26 -4Z"
            fill="none"
            stroke="#f08a3c"
            strokeWidth="3"
          />
          <g fill="#13232e" stroke="#9fc4d8" strokeWidth="3">
            <circle cx="117" cy="358" r="25" />
            <circle cx="473" cy="-296" r="18" />
            <circle cx="-631" cy="-431" r="50" />
            <circle cx="-551" cy="-343" r="10" />
          </g>
          {shot.ghost && (
            <>
              <path
                d={shot.ghost}
                fill="none"
                stroke="#8fa7b4"
                strokeWidth="4"
                strokeDasharray="4 12"
                strokeLinecap="round"
              />
              <path
                d={shot.charge}
                fill="none"
                stroke="#c9a4ff"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <g fill="none" stroke="#c9a4ff" strokeWidth="3">
                <circle cx="-95" cy="285" r="14" />
                <circle cx="-95" cy="285" r="32" />
                <circle cx="-95" cy="285" r="56" strokeDasharray="6 8" />
              </g>
            </>
          )}
          <path
            key={run}
            d={shot.path}
            pathLength="1"
            fill="none"
            stroke="#56cdea"
            strokeWidth="7"
            strokeLinejoin="round"
            className={landed ? undefined : "draw-path"}
            onAnimationEnd={() => setLanded(true)}
          />
          {landed && (
            <>
              {shot.split && (
                <path
                  d={shot.split}
                  fill="none"
                  stroke="#56cdea"
                  strokeWidth="5"
                />
              )}
              <g
                transform={shot.hitAt}
                fill="none"
                stroke="#ffd9a8"
                strokeWidth="5"
              >
                <circle r="42" />
                <circle r="64" strokeWidth="3" />
              </g>
            </>
          )}
          <g fill="#050a12" strokeWidth="4">
            <path d={PLATFORM} transform="translate(143 309)" stroke="#7fdcf2" />
            <path
              d={PLATFORM}
              transform="translate(450 -350) rotate(-30)"
              stroke="#f0923f"
            />
            <path
              d={PLATFORM}
              transform="translate(-539 -480) rotate(28)"
              stroke="#f0709c"
            />
            <path
              d={PLATFORM}
              transform="translate(-133 -108) rotate(-60)"
              stroke="#b6d957"
            />
          </g>
          <g className="text-[60px] font-medium sm:text-[38px]">
            <text x="192" y="306" fill="#7fdcf2">
              You
            </text>
            <text x="494" y="-378" fill="#f5a964">
              Bot 1
            </text>
            <text x="-478" y="-520" fill="#f58bb0">
              Bot 2
            </text>
            <text x="-128" y="-178" textAnchor="middle" fill="#c5e272">
              Bot 3
            </text>
          </g>
        </svg>
        <div
          aria-live="polite"
          className="flex min-w-0 flex-[2_1_320px] flex-col items-start gap-[18px] lg:min-h-[380px]"
        >
          <h3 className="text-[44px] font-extrabold leading-none text-white">
            {shot.name}
          </h3>
          <p>{shot.about}</p>
          <p className="whitespace-pre-line text-[26px] font-bold leading-[1.3] text-white">
            {shot.aim}
          </p>
          <p className="text-orbital-message">{shot.result}</p>
          <PlayLink
            game={games.orbitalWarfare}
            href={orbitalMapUrl(trickShotSeed)}
            from={`trick_shot_${shot.id}`}
            className="py-3 font-bold text-white underline"
          >
            Open this map and try it
          </PlayLink>
        </div>
      </div>
    </section>
  );
}
