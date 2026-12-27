import Container from "@/components/common/Container";
import Section from "@/components/common/Section";
import { josefin } from "@/app/fonts";
import InView from "../animated/InView";
import { achievements } from "@/content/achievements";

export default function Achievements() {
  return (
    <div id="achievements">
      <Section>
        <Container>
          <InView>
            <div className="md:p-10">
              <h2
                className={`${josefin.className} text-3xl tracking-wider in-up-right`}
              >
                Achievements
              </h2>
              <p
                className="my-5 text-sm in-up-right text-gray-400"
                style={{ animationDelay: "0.25s" }}
              >
                In addition to all of my public projects above, I have worked on
                many other bespoke applications and business projects.
              </p>
              <div className="grid md:grid-cols-2 gap-10 mt-10">
                {achievements.map((achievement, aIndex) => {
                  return (
                    <div
                      key={aIndex}
                      className="in-up-right"
                      style={{ animationDelay: `0.5s` }}
                    >
                      <div>
                        <h4
                          className={`${josefin.className} text-xl font-semibold mb-3 tracking-wide inline-block`}
                        >
                          {achievement.name}
                          <span className="bg-gradient-to-br from-teal-200 to-brand-teal h-1 rounded-full block"></span>
                        </h4>
                      </div>
                      {achievement.description
                        .split(/\n{1,}/g)
                        .map((desc, descIndex) => {
                          return (
                            <p
                              key={descIndex}
                              className="mb-3 text-sm text-gray-200"
                            >
                              {desc}
                            </p>
                          );
                        })}
                    </div>
                  );
                })}
              </div>
            </div>
          </InView>
        </Container>
      </Section>
    </div>
  );
}
