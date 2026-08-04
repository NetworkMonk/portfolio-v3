"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { josefin } from "@/app/fonts";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

export const sections = [
  { id: "principles", label: "Principles" },
  { id: "colour", label: "Colour" },
  { id: "typography", label: "Typography" },
  { id: "layout", label: "Layout" },
  { id: "shape", label: "Shape" },
  { id: "motion", label: "Motion" },
  { id: "components", label: "Components" },
  { id: "iconography", label: "Icons" },
  { id: "accessibility", label: "Accessibility" },
  { id: "governance", label: "Governance" },
];

export default function DSNav() {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Design system sections"
      className="bg-[#1c282f] bg-opacity-90 sticky top-0 backdrop-blur-lg z-50 shadow"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center gap-6">
          <Link
            href="/"
            className={`${josefin.className} text-xl shrink-0 flex items-center text-white hover:opacity-75 transition-opacity duration-300`}
          >
            <FontAwesomeIcon
              icon={faArrowLeft}
              className="h-4 w-4 mr-2.5"
              aria-hidden="true"
            />
            James Plant
          </Link>
          <ul className="flex gap-6 overflow-x-auto -mx-1 px-1">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={`inline-flex items-center whitespace-nowrap border-b-2 px-1 pt-1 text-sm font-medium transition-all duration-300 ${
                    active === id
                      ? "border-brand-orange text-white"
                      : "border-transparent text-gray-300 hover:border-gray-100 hover:text-gray-100"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
