"use client";

import { useEffect, useRef, useState } from "react";
import PlayLink from "@/components/site/PlayLink";
import { games } from "@/config/games";
import { intro, platform } from "@/content/openingScene";
import { answer } from "@/lib/openingScene";

const opening = [
  ...intro.map((text) => ({ kind: "story", text })),
  { kind: "room", text: "Platform" },
  { kind: "story", text: platform },
];

const styles = {
  story: "text-blossom-text",
  note: "text-blossom-muted",
  typed: "text-blossom-muted",
  room: "text-blossom-action",
};

export default function OpeningScene({ fontClassName }) {
  const [lines, setLines] = useState(opening);
  const [trainHere, setTrainHere] = useState(true);
  const [done, setDone] = useState(false);
  const [typed, setTyped] = useState("");
  const log = useRef(null);

  // Bring the newest command to the top of the box, so its reply is read from the start.
  useEffect(() => {
    const commands = log.current.querySelectorAll("[data-typed]");
    const latest = commands[commands.length - 1];
    log.current.scrollTop = latest ? latest.offsetTop - 16 : 0;
  }, [lines]);

  const run = (command) => {
    if (!command.trim() || done) return;
    const result = answer(command, trainHere);
    setLines([...lines, { kind: "typed", text: command.trim() }, ...result.lines]);
    setTrainHere(result.trainHere);
    setDone(Boolean(result.done));
    setTyped("");
    // The controls are about to be swapped, so keep keyboard users in the story.
    if (result.done) log.current.focus({ preventScroll: true });
  };

  const restart = () => {
    log.current.focus({ preventScroll: true });
    setLines(opening);
    setTrainHere(true);
    setDone(false);
  };

  const suggestions = [
    "look",
    ...(trainHere ? ["look at train"] : ["look at bench"]),
    "read letter",
    "look at timetable",
    "north",
  ];

  return (
    <section className="px-gutter pb-28 pt-6">
      <div className="mb-10 flex max-w-[760px] flex-col gap-4">
        <h2 className="text-[clamp(44px,5vw,72px)] font-extrabold leading-none tracking-[-0.02em] text-white">
          Step off the train
        </h2>
        <p className="text-[22px]">
          This is how it opens. Type what you want to do, or pick one of the
          commands underneath.
        </p>
      </div>
      <div
        className={`${fontClassName} border border-blossom-line bg-[#150f1e] text-[24px] leading-[1.35]`}
      >
        <div
          ref={log}
          role="log"
          aria-label="The story so far"
          tabIndex={0}
          className="relative h-[420px] overflow-y-auto p-5 sm:px-10 sm:py-8"
        >
          <div className="flex max-w-[34em] flex-col gap-4">
            {lines.map(({ kind, text }, i) => (
              <p
                key={i}
                data-typed={kind === "typed" ? "" : undefined}
                className={styles[kind]}
              >
                {kind === "typed" && <span aria-hidden="true">&gt; </span>}
                {text}
              </p>
            ))}
          </div>
        </div>
        <div className="border-t border-blossom-line p-5 sm:px-10">
          {done ? (
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 font-sans text-[20px]">
              <PlayLink
                game={games.lastBlossom}
                from="opening_scene"
                className="inline-flex min-h-[56px] items-center bg-blossom-action px-7 font-bold text-blossom"
              >
                Carry on in the full game
              </PlayLink>
              <button
                type="button"
                onClick={restart}
                className="py-3 font-medium text-white underline"
              >
                Start again
              </button>
            </div>
          ) : (
            <>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  run(typed);
                }}
                className="flex items-center gap-3"
              >
                <span aria-hidden="true" className="text-blossom-action">
                  &gt;
                </span>
                <input
                  type="text"
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  aria-label="What do you do?"
                  placeholder="What do you do?"
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  maxLength={80}
                  enterKeyHint="go"
                  className="h-12 min-w-0 flex-1 bg-transparent px-1 text-white placeholder:text-blossom-muted"
                />
              </form>
              <div
                role="group"
                aria-label="Commands to try"
                className="mt-3 flex flex-wrap gap-x-6"
              >
                {suggestions.map((command, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => run(command)}
                    className="min-h-11 text-blossom-text underline decoration-dotted underline-offset-4"
                  >
                    {command}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
