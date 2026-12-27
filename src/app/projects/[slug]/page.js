import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import Container from "@/components/common/Container";
import Footer from "@/components/sections/Footer";
import { josefin } from "@/app/fonts";
import { projects } from "@/content/projects";

const projectPages = projects.filter((project) => project.slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return projectPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projectPages.find((item) => item.slug === slug);

  return {
    title: `${project.pageTitle} | James Plant`,
    description: project.summary,
    openGraph: {
      type: "article",
      siteName: "James Plant",
      locale: "en_GB",
      url: "./",
      images: [{ url: project.image, alt: project.imageAlt }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projectPages.find((item) => item.slug === slug);
  const otherProjects = projectPages.filter((item) => item.slug !== slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": project.schemaType,
    name: project.name,
    description: project.summary,
    url: project.link,
    image: `https://www.jamesplant.me${project.image}`,
    creator: {
      "@type": "Person",
      name: "James Plant",
      url: "https://www.jamesplant.me",
    },
  };

  return (
    <>
      <nav
        aria-label="Main"
        className="bg-[#1c282f] bg-opacity-90 sticky top-0 backdrop-blur-lg z-50 shadow"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
          <Link
            href="/"
            className={`${josefin.className} text-xl flex items-center text-white hover:opacity-75 transition-opacity duration-300`}
          >
            <FontAwesomeIcon
              icon={faArrowLeft}
              className="h-4 w-4 mr-2.5"
              aria-hidden="true"
            />
            James Plant
          </Link>
          <Link
            href="/#projects"
            className="text-sm font-medium text-gray-300 hover:text-gray-100 transition-colors duration-300"
          >
            All projects
          </Link>
        </div>
      </nav>

      <main>
        <Container>
          <article className="md:px-10 py-10 md:py-16">
            <p className="text-xs font-bold tracking-widest uppercase text-gray-400">
              {project.subtitle}
            </p>
            <h1
              className={`${josefin.className} text-5xl md:text-6xl font-bold tracking-wide mt-5`}
            >
              {project.name}
            </h1>
            <p className="text-xl md:text-2xl font-semibold mt-6 max-w-3xl">
              {project.summary}
            </p>
            <a
              href={project.link}
              target="_blank"
              rel="noopener"
              className="inline-block mt-8 bg-gradient-to-br from-orange-400 to-brand-orange text-white rounded px-5 py-3 hover:opacity-75 transition-opacity duration-300"
            >
              {project.linkLabel}
            </a>

            <Image
              src={project.image}
              alt={project.imageAlt}
              width={project.imageWidth}
              height={project.imageHeight}
              sizes="(min-width: 1152px) 1032px, 100vw"
              preload
              className="w-full h-auto rounded-xl shadow-xl mt-12"
            />

            <div className="grid lg:grid-cols-3 gap-10 mt-12">
              <div className="lg:col-span-2">
                {project.sections.map((section) => (
                  <section key={section.heading} className="mb-10">
                    <h2
                      className={`${josefin.className} text-3xl tracking-wider mb-4`}
                    >
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mb-4 text-gray-200 leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </section>
                ))}
              </div>
              <aside>
                <h2 className="text-xs font-bold tracking-wider uppercase mb-4">
                  Technologies Used
                </h2>
                <ul className="flex flex-wrap gap-3">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="bg-brand-platinum bg-opacity-15 text-gray-100 rounded px-3 py-2 text-sm font-medium"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </aside>
            </div>

            <h2 className={`${josefin.className} text-3xl tracking-wider mt-10`}>
              More projects
            </h2>
            <ul className="grid sm:grid-cols-3 gap-5 mt-6">
              {otherProjects.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/projects/${item.slug}`}
                    className="block h-full rounded-lg p-5 bg-brand-platinum bg-opacity-15 hover:bg-opacity-100 hover:text-brand-black transition-all duration-300"
                  >
                    <span className="block font-semibold">{item.name}</span>
                    <span className="block text-sm opacity-70">
                      {item.subtitle}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        </Container>
      </main>

      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
