import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import Container from "../common/Container";
import {
  faFacebook,
  faGithub,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  return (
    <section className="mt-10 py-3">
      <Container>
        <div className="md:px-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          <div>© 2026 James Plant</div>
          <Link
            href="/design-system"
            className="text-gray-400 hover:text-white transition-colors duration-300"
          >
            Design System
          </Link>
          <div className="ml-auto flex gap-4">
            <a
              href="https://www.linkedin.com/in/james-plant-7ab317b/"
              rel="noreferrer"
              title="Linkedin"
            >
              <FontAwesomeIcon
                icon={faLinkedin}
                className="inline-block w-6 h-6"
              />
            </a>
            <a
              href="https://www.github.com/NetworkMonk/"
              rel="noreferrer"
              title="Linkedin"
            >
              <FontAwesomeIcon
                icon={faGithub}
                className="inline-block w-6 h-6"
              />
            </a>
            <a
              href="https://www.instagram.com/networkmonkey/"
              rel="noreferrer"
              title="Linkedin"
            >
              <FontAwesomeIcon
                icon={faInstagram}
                className="inline-block w-6 h-6"
              />
            </a>
            <a
              href="https://www.facebook.com/james.plant.31/"
              rel="noreferrer"
              title="Linkedin"
            >
              <FontAwesomeIcon
                icon={faFacebook}
                className="inline-block w-6 h-6"
              />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
