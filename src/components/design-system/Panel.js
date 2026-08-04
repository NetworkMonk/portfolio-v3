import { josefin } from "@/app/fonts";
import Container from "@/components/common/Container";
import InView from "@/components/animated/InView";

export default function Panel({ id, index, title, description, children }) {
  return (
    <section id={id} className="scroll-mt-20 py-10 md:py-16">
      <Container>
        <InView>
          <div className="md:px-10">
            <div className="max-w-3xl">
              <p
                className="text-xs font-bold tracking-widest uppercase text-gray-400 in-up-right"
                style={{ animationDelay: "0s" }}
              >
                <span className="inline-block h-2.5 w-2.5 mr-2.5 rounded-full bg-gradient-to-br from-teal-200 to-brand-teal align-middle" />
                {index}
              </p>
              <h2
                className={`${josefin.className} text-3xl tracking-wider mt-3 in-up-right`}
                style={{ animationDelay: "0.1s" }}
              >
                {title}
              </h2>
              {description && (
                <p
                  className="my-5 text-sm text-gray-400 in-up-right"
                  style={{ animationDelay: "0.2s" }}
                >
                  {description}
                </p>
              )}
            </div>
            <div className="mt-10">{children}</div>
          </div>
        </InView>
      </Container>
    </section>
  );
}
