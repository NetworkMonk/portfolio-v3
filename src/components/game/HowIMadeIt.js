import Image from "next/image";

export default function HowIMadeIt({ image, media, caption, children }) {
  return (
    <section className="px-gutter py-28">
      <div className="flex flex-wrap items-center gap-x-16 gap-y-10">
        <div className="flex min-w-0 flex-[2_1_360px] flex-col gap-5">
          <h2 className="text-[clamp(44px,5vw,72px)] font-extrabold leading-none tracking-[-0.02em] text-white">
            How I made it
          </h2>
          {children}
        </div>
        <figure className="flex min-w-0 flex-[3_1_480px] flex-col gap-3.5">
          {media ?? (
            <Image
              {...image}
              alt={image.alt}
              sizes="(min-width: 1024px) 55vw, 90vw"
              className="aspect-[4/3] w-full border border-orbital-line object-cover"
            />
          )}
          <figcaption className="text-[18px]">{caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
