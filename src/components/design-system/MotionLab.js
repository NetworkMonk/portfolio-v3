"use client";

import { useState } from "react";
import { motionTokens } from "./tokens";
import Specimen from "./Specimen";

export default function MotionLab() {
  const [replay, setReplay] = useState(0);

  return (
    <div>
      <button
        type="button"
        onClick={() => setReplay((count) => count + 1)}
        className="bg-gradient-to-br from-orange-400 to-brand-orange text-white rounded px-5 py-3 text-sm hover:opacity-75 transition-opacity duration-300"
      >
        Replay all animations
      </button>

      <div key={replay} className="in-view grid md:grid-cols-2 gap-5 mt-8">
        {motionTokens.map((motion) => (
          <Specimen
            key={motion.name}
            label={`.${motion.name}`}
            note={motion.duration}
            code={`transform: ${motion.keyframe}`}
          >
            <div className="w-full">
              <div className="h-24 flex items-end">
                <div
                  className={`h-16 w-16 rounded-lg bg-gradient-to-br from-teal-200 to-brand-teal ${motion.demoClass}`}
                />
              </div>
              <p className="text-xs text-gray-300 mt-5">{motion.usage}</p>
            </div>
          </Specimen>
        ))}

        <Specimen
          label="Stagger cascade"
          note="index / 8 + 0.2s"
          code="style={{ animationDelay: `${index / 8 + 0.2}s` }}"
        >
          <div className="flex flex-wrap gap-3">
            {["Next.js", "React", "Shopify", "Tailwind", "GraphQL", "Node", "Liquid", "Vercel"].map(
              (item, index) => (
                <span
                  key={item}
                  className="bg-brand-platinum bg-opacity-15 text-gray-100 rounded p-3 text-sm font-medium tracking-widest in-up"
                  style={{ animationDelay: `${index / 8 + 0.2}s` }}
                >
                  <span className="inline-block rounded-full h-2.5 w-2.5 mr-2.5 bg-teal-400" />
                  {item}
                </span>
              )
            )}
          </div>
        </Specimen>

        <Specimen
          label="Easing"
          note="cubic-bezier(0.455, 0.03, 0.515, 0.955)"
          code="animation-timing-function: cubic-bezier(0.455, 0.03, 0.515, 0.955)"
        >
          <div className="flex flex-wrap items-center gap-8">
            <svg
              viewBox="-6 -6 112 112"
              className="h-32 w-32 shrink-0"
              aria-label="Ease-in-out curve"
              role="img"
            >
              <path
                d="M0 100 L100 100 M0 100 L0 0"
                stroke="currentColor"
                strokeOpacity="0.2"
                strokeWidth="1"
                fill="none"
              />
              <path
                d="M0 100 C45.5 97 51.5 4.5 100 0"
                stroke="url(#my-cool-gradient)"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
              <circle cx="0" cy="100" r="3" fill="#99f6e4" />
              <circle cx="100" cy="0" r="3" fill="#028090" />
            </svg>
            <p className="text-xs text-gray-300 max-w-xs">
              A symmetrical ease-in-out. Things speed up and slow down at the
              same rate, which keeps a staggered grid feeling tidy rather than
              bouncy. The block motif in the hero is the exception. It
              overshoots by 5px and settles back.
            </p>
          </div>
        </Specimen>
      </div>
    </div>
  );
}
