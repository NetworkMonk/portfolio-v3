"use client";

import { track } from "@/lib/track";

export default function PlayLink({ game, href, from, className, children }) {
  return (
    <a
      href={href ?? game.url}
      className={className}
      onClick={() => track("game_play", { game: game.id, from })}
    >
      {children}
    </a>
  );
}
