"use client";

import { useState } from "react";
import Link from "next/link";
import { track } from "@/lib/track";

export default function SignupForm({ className = "bg-orbital-action" }) {
  const [status, setStatus] = useState("idle");

  const submit = async (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    // Zoho's spam trap: only a script that skips this handler leaves it in.
    data.delete("zc_spmSubmit");
    setStatus("sending");

    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        body: data,
      });
      if (!response.ok) throw new Error();
      setStatus("sent");
      track("sign_up", { list: "games" });
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section className={`focus-dark px-gutter py-[72px] text-[#04141b] ${className}`}>
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-7">
        <div className="min-w-0 flex-[1_1_380px]">
          <h2 className="mb-2.5 text-[clamp(34px,3.6vw,52px)] font-extrabold leading-[1.05] tracking-[-0.02em]">
            Get the next game first
          </h2>
          <p className="max-w-[28em]">
            I’ll email you when there’s a new game or an early build to try.
            Nothing else.
          </p>
        </div>
        <div className="min-w-0 flex-[1_1_380px]">
          {status !== "sent" && (
            <form
              action="/api/signup"
              method="POST"
              onSubmit={submit}
              className="flex flex-wrap items-end gap-3"
            >
              <label className="flex min-w-0 flex-[1_1_220px] flex-col gap-1.5 font-medium">
                Email address
                <input
                  type="email"
                  name="CONTACT_EMAIL"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="h-14 w-full border-2 border-[#04141b] bg-white px-4 text-[#04141b] placeholder:text-[#5b6f78]"
                />
              </label>
              <input type="hidden" name="zc_spmSubmit" value="ZCSPMSUBMIT" />
              <button
                type="submit"
                disabled={status === "sending"}
                className="h-14 bg-[#04141b] px-8 font-bold text-white disabled:opacity-70"
              >
                {status === "sending" ? "Sending" : "Sign up"}
              </button>
              <Link href="/privacy" className="basis-full text-[18px] underline">
                How I use your email address
              </Link>
            </form>
          )}
          <p role="status" className="text-[22px] font-bold">
            {status === "sent" &&
              "Check your inbox and confirm your email address."}
            {status === "failed" && (
              <span className="mt-3 block">
                That didn’t send. Try again in a minute.
              </span>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
