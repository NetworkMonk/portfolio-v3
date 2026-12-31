import Link from "next/link";
import { hireUrl } from "@/config/site";

export default function Header({ links }) {
  return (
    <header className="relative z-[2] flex flex-wrap items-center justify-between gap-x-8 gap-y-2 px-gutter py-5">
      <Link href="/" className="py-2 text-[24px] font-bold text-white">
        James Plant
      </Link>
      <nav
        aria-label="Main"
        className="flex flex-wrap gap-x-5 gap-y-1 text-[18px] sm:gap-x-7"
      >
        {links.map(({ href, label }) => (
          <Link key={href} href={href} className="py-2.5">
            {label}
          </Link>
        ))}
        <a href={hireUrl} className="py-2.5 underline">
          Hire me
        </a>
      </nav>
    </header>
  );
}
