"use client";

import { useEffect, useRef, useState } from "react";
import PlayLink from "@/components/site/PlayLink";
import { games } from "@/config/games";
import { makeContours, simulate, toPath } from "@/lib/miniGame";
import { track } from "@/lib/track";

const contours = makeContours();
const POINTS_PER_SECOND = 90;

function resultMessage({ end, near }) {
  if (end === "hit") return "Hit! Now try it against three bots that shoot back.";
  if (end === "star")
    return "Straight into the star. Aim wider and let gravity pull it round.";
  return `Missed by ${near}. Use the trail to correct your next shot.`;
}

function Slider({ label, value, unit, onChange, ...range }) {
  return (
    <label className="grid grid-cols-[72px_minmax(0,1fr)_56px] items-center gap-3">
      <span>{label}</span>
      <input
        type="range"
        step="1"
        value={value}
        aria-label={label}
        aria-valuetext={`${value}${unit}`}
        onChange={(e) => onChange(Number(e.target.value))}
        className="m-0 h-11 w-full cursor-pointer accent-orbital-action"
        {...range}
      />
      <span aria-hidden="true" className="tabular-nums text-white">
        {value}
        {unit}
      </span>
    </label>
  );
}

export default function MiniGame() {
  const [angle, setAngle] = useState(298);
  const [power, setPower] = useState(60);
  const [message, setMessage] = useState("Set your shot, then fire.");
  const [oldTrails, setOldTrails] = useState([]);
  const [hit, setHit] = useState(false);
  const trail = useRef(null);
  const lastPath = useRef("");
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const fire = () => {
    cancelAnimationFrame(frame.current);
    const shot = simulate(angle, power);
    const path = toPath(shot.pts);
    const previous = lastPath.current;
    lastPath.current = path;

    if (previous) setOldTrails((old) => [...old, previous].slice(-4));
    setHit(false);
    setMessage("Shot in flight.");
    track("mini_game_shot", { angle, power, result: shot.end });
    if (shot.end === "hit") track("mini_game_hit", { angle, power });

    const finish = () => {
      trail.current.setAttribute("d", path);
      setHit(shot.end === "hit");
      setMessage(resultMessage(shot));
    };

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    let start;
    const step = (now) => {
      start ??= now;
      const shown = 1 + Math.floor(((now - start) / 1000) * POINTS_PER_SECOND);
      if (shown >= shot.pts.length) {
        finish();
        return;
      }
      trail.current.setAttribute("d", toPath(shot.pts.slice(0, shown)));
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  // On phones the map sits between the intro and the controls, so the shot is
  // on screen when you fire. From lg up, the text and controls share a column.
  return (
    <section className="flex flex-col gap-6 px-gutter pb-[72px] pt-2 lg:grid lg:grid-cols-[2fr_3fr] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-8 lg:gap-y-0">
      <div className="relative z-[1] flex flex-col gap-6 lg:col-start-1 lg:row-start-2">
        <h1 className="text-[clamp(64px,8.2vw,124px)] font-extrabold leading-[0.92] tracking-[-0.03em] text-white">
          I make games.
        </h1>
        <p className="max-w-[24em] text-[22px]">
          My latest is Orbital Warfare: artillery in orbit, where gravity bends
          every shot. This is a tiny version of it. Try to hit the pink
          platform.
        </p>
      </div>

      <div className="min-w-0 lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:self-center">
        <svg
          viewBox="-54 0 954 720"
          role="img"
          aria-label="An orange star with three orbits. Your blue platform is lower right, the pink target is upper left."
          className="block h-auto w-full overflow-visible"
        >
          <defs>
            <radialGradient id="glow">
              <stop offset="0.25" stopColor="#e8752a" stopOpacity="0.55" />
              <stop offset="1" stopColor="#e8752a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g fill="none" stroke="#5d7685" strokeWidth="1.5" strokeDasharray="9 8">
            <ellipse cx="430" cy="350" rx="200" ry="140" />
            <ellipse cx="430" cy="350" rx="330" ry="230" />
            <ellipse cx="430" cy="350" rx="480" ry="335" />
          </g>
          <circle cx="430" cy="350" r="190" fill="url(#glow)" />
          <circle
            cx="430"
            cy="350"
            r="70"
            fill="#5a2208"
            stroke="#ff9d4d"
            strokeWidth="3"
          />
          <path d={contours} fill="none" stroke="#f08a3c" strokeWidth="2.5" />
          <path
            d={oldTrails.join("")}
            fill="none"
            stroke="#56cdea"
            strokeWidth="2"
            opacity="0.35"
          />
          <path
            ref={trail}
            fill="none"
            stroke="#56cdea"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <g
            transform="translate(130 255)"
            fill="none"
            stroke="#f0709c"
            strokeWidth="3"
          >
            <path
              d="M-34 -8h20v16h-20zM14 -8h20v16h-20zM-14 0h28M-9 -9h18v18h-18z"
              transform="rotate(28)"
            />
            <path d="M-46 -30v-16h16M46 -30v-16h-16M-46 30v16h16M46 30v16h-16" />
          </g>
          <text
            x="130"
            y="336"
            textAnchor="middle"
            fill="#f58bb0"
            className="text-[44px] sm:text-[26px]"
          >
            Target
          </text>
          <g
            transform="translate(760 590)"
            fill="none"
            stroke="#56cdea"
            strokeWidth="3"
          >
            <circle r="74" strokeWidth="1.5" strokeDasharray="2 7" />
            <path d="M-34 -8h20v16h-20zM14 -8h20v16h-20zM-14 0h28M-9 -9h18v18h-18z" />
            <path
              d="M0 -20V-108M-8 -94L0 -108L8 -94"
              transform={`rotate(${angle})`}
            />
          </g>
          <text
            x="760"
            y="704"
            textAnchor="middle"
            fill="#7fdcf2"
            className="text-[44px] sm:text-[26px]"
          >
            You
          </text>
          {hit && (
            <g fill="none" stroke="#ffd9a8" strokeWidth="4">
              <circle cx="130" cy="255" r="58" />
              <circle cx="130" cy="255" r="84" strokeWidth="2" />
            </g>
          )}
        </svg>
      </div>

      <div className="relative z-[1] flex flex-col gap-6 lg:col-start-1 lg:row-start-3 lg:mt-6">
        <div className="flex max-w-[440px] flex-col gap-1">
          <Slider
            label="Angle"
            min="180"
            max="359"
            value={angle}
            unit="°"
            onChange={setAngle}
          />
          <Slider
            label="Power"
            min="40"
            max="100"
            value={power}
            unit="%"
            onChange={setPower}
          />
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={fire}
            className="cut-corners min-h-[60px] bg-orbital-action px-11 text-[24px] font-extrabold text-orbital"
          >
            Fire
          </button>
          <PlayLink
            game={games.orbitalWarfare}
            from="mini_game"
            className="py-3 font-medium text-white underline"
          >
            Play the full game
          </PlayLink>
        </div>
        <p
          role="status"
          className="min-h-[60px] max-w-[24em] text-orbital-message"
        >
          {message}
        </p>
      </div>
    </section>
  );
}
