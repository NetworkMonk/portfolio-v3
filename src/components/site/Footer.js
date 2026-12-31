import Link from "next/link";
import { socialLinks } from "@/config/site";

export default function Footer({ className = "" }) {
  return (
    <footer
      className={`flex flex-wrap justify-between gap-x-8 gap-y-2 text-[18px] ${className}`}
    >
      <span className="py-2.5">© 2026 James Plant</span>
      <span className="flex flex-wrap gap-x-7">
        {socialLinks.map(({ href, label }) => (
          <a key={href} href={href} className="py-2.5 underline">
            {label}
          </a>
        ))}
        <Link href="/privacy" className="py-2.5 underline">
          Privacy
        </Link>
      </span>
    </footer>
  );
}
