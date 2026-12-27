import Container from "@/components/common/Container";
import Section from "@/components/common/Section";
import Footer from "@/components/sections/Footer";
import InView from "@/components/animated/InView";
import Blocks from "@/components/animated/Blocks";
import { josefin, montserrat } from "@/app/fonts";
import DSNav from "@/components/design-system/DSNav";
import Panel from "@/components/design-system/Panel";
import Specimen from "@/components/design-system/Specimen";
import Swatch from "@/components/design-system/Swatch";
import MotionLab from "@/components/design-system/MotionLab";
import ToggleDemo from "@/components/design-system/ToggleDemo";
import {
  brandColours,
  breakpoints,
  cardGradients,
  contrastPairs,
  elevationScale,
  gradients,
  radiusScale,
  spacingScale,
  staggerRecipes,
  surfaceColours,
  textColours,
  typeScale,
  zLayers,
} from "@/components/design-system/tokens";

export const metadata = {
  title: "Design System | James Plant, UI/UX & Front-End Portfolio",
  description:
    "The design system behind jamesplant.me. Colour, type, spacing, motion and components, documented from the code that actually runs the site.",
};

const principles = [
  {
    title: "Dark, with one exception",
    body: "The background is a single gradient running the full height of the page, from #101C24 down to #06080C, so things get darker the further you scroll. The cookie banner is the only light surface anywhere on the site. It breaks the style on purpose, with hard black borders instead of soft tints, because a consent notice needs to be readable before it needs to be on brand.",
  },
  {
    title: "One accent colour, one action",
    body: "Orange only goes on the primary button. Teal does the friendly work: the availability dot, the quote marks, the rules under achievement headings. Everything else is platinum at some opacity. When something new wants attention, I work out what it should take that attention from rather than reaching for another colour.",
  },
  {
    title: "Depth comes from tint",
    body: "Surfaces are platinum laid over the background at 5% for quiet containers and 15% for anything you can click. There are hardly any borders. On hover, that 15% goes to full strength and the text flips to near black, which is how a card can also behave like a button without looking like one.",
  },
  {
    title: "Motion helps you read",
    body: "Everything animates in on an intersection observer, moves 50px at most, and runs on the same easing curve. The delay comes from the item's index, so a grid cascades instead of appearing all at once. Nothing loops, and nothing replays when you scroll back up.",
  },
];

const componentInventory = [
  { name: "Nav", path: "components/common/Nav.js", note: "Headless UI Disclosure, sticky, blurred" },
  { name: "Container", path: "components/common/Container.js", note: "max-w-6xl with 20px padding" },
  { name: "Section", path: "components/common/Section.js", note: "Handles the gap between sections" },
  { name: "InView", path: "components/animated/InView.js", note: "Adds .in-view, which releases every animation" },
  { name: "Blocks", path: "components/animated/Blocks.js", note: "The stepped motif in the hero" },
  { name: "Toggle", path: "components/cookie-consent/Toggle.js", note: "Headless UI Switch" },
  { name: "FloatingBanner", path: "components/cookie-consent/FloatingBanner.js", note: "The light cookie surface" },
  { name: "Customise", path: "components/cookie-consent/Customise.js", note: "Cookie preferences dialog" },
];

const accessibilityPractices = [
  {
    title: "Real structure",
    detail:
      "Testimonials use figure and blockquote, navigation is a list of links, and every section starts with an actual heading. The page outlines properly in a screen reader without needing ARIA to patch over it.",
  },
  {
    title: "Labelled controls",
    detail:
      "Anything that is only an icon carries an sr-only label, decorative shapes are hidden with aria-hidden, and the nav on this page marks whichever section you are in with aria-current.",
  },
  {
    title: "Keyboard first",
    detail:
      "The section links are real anchors with a scroll-mt offset, so you can tab to them, open them in a new tab, and hear them announced as links. The nav button gets a focus-visible ring with a 2px offset.",
  },
  {
    title: "Images that explain themselves",
    detail:
      "Every image has a proper alt description, and next/image makes width and height compulsory, so nothing jumps around while the page loads.",
  },
];

export default function DesignSystem() {
  return (
    <>
      <svg
        style={{ width: 0, height: 0, position: "absolute" }}
        aria-hidden="true"
        focusable="false"
      >
        <linearGradient id="my-cool-gradient" x2="1" y2="1">
          <stop offset="0%" stopColor="#99f6e4" />
          <stop offset="100%" stopColor="#028090" />
        </linearGradient>
      </svg>

      <DSNav />

      <Section>
        <Container>
          <InView>
            <div className="relative md:px-10 py-16 md:py-24">
              <div className="max-w-3xl">
                <p
                  className="text-xs font-bold tracking-widest uppercase text-gray-400 in-up-right"
                  style={{ animationDelay: "0s" }}
                >
                  UI / UX Portfolio Piece
                </p>
                <h1
                  className={`${josefin.className} text-5xl md:text-6xl font-bold tracking-wide mt-5 in-up-right`}
                  style={{ animationDelay: "0.25s" }}
                >
                  The Design System
                </h1>
                <p
                  className="text-2xl md:text-3xl font-semibold tracking-wide mt-8 in-up-right"
                  style={{ animationDelay: "0.5s" }}
                >
                  Everything that makes the rest of this site look the way it
                  does.
                </p>
                <p
                  className="text-sm text-gray-400 mt-8 in-up-right"
                  style={{ animationDelay: "0.75s" }}
                >
                  I built this page out of the same config, stylesheet and
                  components that run the rest of the site, so none of it is a
                  screenshot. The buttons are real buttons. The animations
                  replay when you press the button in the motion section. The
                  contrast numbers were measured rather than guessed at. If I
                  change a colour in the Tailwind config tomorrow, this page
                  changes with it.
                </p>
                <div
                  className="flex flex-wrap gap-3 mt-10 in-up-right"
                  style={{ animationDelay: "1s" }}
                >
                  {[
                    "Next.js 16 · App Router",
                    "Tailwind CSS 3.4",
                    "Montserrat + Josefin Sans",
                    "Dark background",
                    "5 brand colours",
                  ].map((chip) => (
                    <span
                      key={chip}
                      className="bg-brand-platinum bg-opacity-15 text-gray-100 rounded p-3 text-xs font-medium tracking-widest"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
              <Blocks />
            </div>
          </InView>
        </Container>
      </Section>

      <Panel
        id="principles"
        index="01 · Principles"
        title="Four rules I keep coming back to"
        description="Most of the decisions further down this page fall out of these four. When I am not sure about something, this is usually where I start."
      >
        <div className="grid md:grid-cols-2 gap-5">
          {principles.map((principle, index) => (
            <div
              key={principle.title}
              className="rounded-lg bg-brand-platinum bg-opacity-5 p-5 md:p-8 in-up"
              style={{ animationDelay: `${index / 8 + 0.3}s` }}
            >
              <h3
                className={`${josefin.className} text-xl font-semibold tracking-wide inline-block`}
              >
                {principle.title}
                <span className="bg-gradient-to-br from-teal-200 to-brand-teal h-1 rounded-full block mt-2" />
              </h3>
              <p className="text-sm text-gray-200 mt-5">{principle.body}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel
        id="colour"
        index="02 · Colour"
        title="Five colours, and a lot of opacity"
        description="The palette is small on purpose. The five brand colours are named in tailwind.config.js. The background lives in globals.css as RGB channel values so it can be built into a gradient. Everything else on the site is one of these at a lower opacity."
      >
        <h3 className="text-xs font-bold tracking-wider uppercase text-gray-400">
          Brand
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-5">
          {brandColours.map((colour) => (
            <Swatch key={colour.token} {...colour} />
          ))}
        </div>

        <h3 className="text-xs font-bold tracking-wider uppercase text-gray-400 mt-12">
          Surfaces
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-5">
          {surfaceColours.map((colour) => (
            <Swatch key={colour.token} {...colour} />
          ))}
        </div>

        <h3 className="text-xs font-bold tracking-wider uppercase text-gray-400 mt-12">
          Text
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
          {textColours.map((colour) => (
            <Swatch key={colour.token} {...colour} />
          ))}
        </div>

        <h3 className="text-xs font-bold tracking-wider uppercase text-gray-400 mt-12">
          Gradients
        </h3>
        <div className="grid md:grid-cols-2 gap-5 mt-5">
          {gradients.map((gradient) => (
            <Specimen
              key={gradient.name}
              label={gradient.name}
              note={gradient.stops}
              code={gradient.classes}
            >
              <div className="w-full">
                <div className={`h-16 w-full rounded ${gradient.classes}`} />
                <p className="text-xs text-gray-300 mt-5">{gradient.usage}</p>
              </div>
            </Specimen>
          ))}
        </div>

        <h3 className="text-xs font-bold tracking-wider uppercase text-gray-400 mt-12">
          Project card palette
        </h3>
        <p className="text-sm text-gray-400 mt-3 max-w-3xl">
          Project cards are the one place the palette opens up. Each project in
          the CMS stores a background key, and that key maps to one of these
          nine gradients. You pick from the list, you cannot type in a colour.
          If a key does not match anything, the card falls back to green-teal
          rather than rendering with no background at all.
        </p>
        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3 mt-5">
          {cardGradients.map((gradient) => (
            <div key={gradient.key}>
              <div className={`h-20 rounded-xl shadow-xl ${gradient.classes}`} />
              <p className="font-mono text-[11px] text-gray-400 mt-2 break-all">
                {gradient.key}
              </p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel
        id="typography"
        index="03 · Typography"
        title="Two typefaces, doing different jobs"
        description="Josefin Sans handles anything that names something, like the wordmark, section headings and project titles. Montserrat handles anything that explains something. I never mix them in the same line."
      >
        <div className="grid md:grid-cols-2 gap-5">
          <Specimen label="Display" note="Josefin Sans · next/font/google">
            <div className="w-full">
              <p className={`${josefin.className} text-4xl tracking-wide`}>
                Aa Gg Rr
              </p>
              <p className="text-xs text-gray-300 mt-5">
                Geometric and quite light, noticeably lighter than Montserrat at
                the same weight. I always give it tracking-wide or more. Without
                the letter spacing it looks like every other geometric sans.
              </p>
              <p className="font-mono text-[11px] text-gray-400 mt-3">
                josefin.className
              </p>
            </div>
          </Specimen>

          <Specimen label="Text" note="Montserrat · applied on <body>">
            <div className="w-full">
              <p className={`${montserrat.className} text-4xl`}>Aa Gg Rr</p>
              <p className="text-xs text-gray-300 mt-5">
                Set once on the body element, so every component inherits it and
                nothing has to import it. It holds up well at 14px, which is
                where most of the copy on this site sits.
              </p>
              <p className="font-mono text-[11px] text-gray-400 mt-3">
                layout.js → body className
              </p>
            </div>
          </Specimen>
        </div>
        <p className="text-sm text-gray-400 mt-5 max-w-3xl">
          Two faces and no third. Both load through next/font with display:
          swap, which copies the font files into the build so the browser never
          has to go and ask Google for them. The second face costs almost
          nothing at runtime.
        </p>

        <h3 className="text-xs font-bold tracking-wider uppercase text-gray-400 mt-12">
          Scale
        </h3>
        <div className="rounded-lg bg-brand-platinum bg-opacity-5 mt-5 divide-y divide-white divide-opacity-10">
          {typeScale.map((step) => (
            <div
              key={step.token}
              className="p-5 md:p-8 grid md:grid-cols-12 gap-5 items-baseline"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-sm">{step.token}</p>
                <p className="font-mono text-[11px] text-gray-400 mt-1">
                  {step.size} · {step.weight}
                </p>
                <p className="font-mono text-[11px] text-gray-400">
                  {step.face}
                </p>
                <p className="font-mono text-[11px] text-gray-400">
                  {step.tracking}
                </p>
              </div>
              <div className="md:col-span-5">
                <p
                  className={`${
                    step.display ? josefin.className : ""
                  } ${step.sampleClass}`}
                >
                  {step.sample}
                </p>
              </div>
              <p className="md:col-span-4 text-xs text-gray-300">{step.role}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-5 mt-5">
          <Specimen
            label="Letter-spacing"
            note="Three steps"
            code="tracking-wide 0.025em · tracking-wider 0.05em · tracking-widest 0.1em"
          >
            <div className="w-full flex flex-col gap-4">
              <p className={`${josefin.className} text-2xl tracking-wide`}>
                tracking-wide for display headings
              </p>
              <p className={`${josefin.className} text-2xl tracking-wider`}>
                tracking-wider for section titles
              </p>
              <p className="text-sm font-medium tracking-widest">
                TRACKING-WIDEST FOR PILLS AND LABELS
              </p>
            </div>
          </Specimen>

          <Specimen label="Heading pattern" note="Used by all five sections">
            <div className="w-full">
              <h4 className={`${josefin.className} text-3xl tracking-wider`}>
                Achievements
              </h4>
              <p className="my-5 text-sm text-gray-400">
                Every section opens the same way. A Josefin heading at
                text-3xl, then a muted line at text-sm that animates in a
                quarter of a second behind it. Repeating it means you stop
                having to look for where a section begins.
              </p>
            </div>
          </Specimen>
        </div>
      </Panel>

      <Panel
        id="layout"
        index="04 · Layout & Spacing"
        title="One container, six spacing steps"
        description="Content sits in a 1152px container with 20px of padding, and picks up another 40px above 768px. Sections carry their own vertical margin, so you build a page by stacking them and no component has to know what is above or below it."
      >
        <div className="grid md:grid-cols-2 gap-5">
          <Specimen
            label="Container"
            note="components/common/Container.js"
            code="max-w-6xl mx-auto p-5"
          >
            <div className="w-full">
              <div className="rounded bg-brand-platinum bg-opacity-5 p-2">
                <div className="rounded bg-gradient-to-br from-teal-200 to-brand-teal h-12 flex items-center justify-center text-xs font-bold tracking-widest text-brand-black">
                  1152px MAX
                </div>
              </div>
              <p className="text-xs text-gray-300 mt-5">
                The nav is the one exception at max-w-7xl, so the bar runs
                slightly wider than the content underneath it.
              </p>
            </div>
          </Specimen>

          <Specimen
            label="Section"
            note="components/common/Section.js"
            code="my-5 → inner md:p-10"
          >
            <div className="w-full flex flex-col gap-2">
              {["Testimonials", "Projects", "Achievements"].map((name) => (
                <div
                  key={name}
                  className="rounded bg-brand-platinum bg-opacity-15 px-4 py-3 text-xs font-medium tracking-widest"
                >
                  {name}
                </div>
              ))}
              <p className="text-xs text-gray-300 mt-3">
                20px between sections and 40px inside them above 768px. The
                inner padding does most of the work here.
              </p>
            </div>
          </Specimen>
        </div>

        <h3 className="text-xs font-bold tracking-wider uppercase text-gray-400 mt-12">
          Spacing steps in use
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
          {spacingScale.map((step) => (
            <div
              key={step.token}
              className="rounded-lg bg-brand-platinum bg-opacity-5 p-5"
            >
              <div className="flex items-center gap-4">
                <span
                  className="block h-3 rounded-full bg-gradient-to-br from-teal-200 to-brand-teal"
                  style={{ width: step.px }}
                />
                <span className="font-mono text-[11px] text-gray-400">
                  {step.px}
                </span>
              </div>
              <p className="font-mono text-sm mt-4">{step.token}</p>
              <p className="text-xs text-gray-300 mt-1">{step.usage}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-400 mt-5 max-w-3xl">
          Tailwind gives you the whole 4px scale, but I only really use six
          steps of it. Sticking to 12, 20 and 40 means two components written
          months apart still line up without anyone measuring anything.
        </p>

        <h3 className="text-xs font-bold tracking-wider uppercase text-gray-400 mt-12">
          Breakpoints
        </h3>
        <div className="rounded-lg bg-brand-platinum bg-opacity-5 mt-5 divide-y divide-white divide-opacity-10">
          {breakpoints.map((point) => (
            <div key={point.token} className="p-5 grid md:grid-cols-12 gap-3">
              <p className="font-mono text-sm md:col-span-2">{point.token}</p>
              <p className="font-mono text-[11px] text-gray-400 md:col-span-3">
                {point.width}
              </p>
              <p className="text-xs text-gray-300 md:col-span-7">
                {point.behaviour}
              </p>
            </div>
          ))}
        </div>

        <h3 className="text-xs font-bold tracking-wider uppercase text-gray-400 mt-12">
          Stacking order
        </h3>
        <div className="rounded-lg bg-brand-platinum bg-opacity-5 mt-5 divide-y divide-white divide-opacity-10">
          {zLayers.map((layer) => (
            <div key={layer.token} className="p-5 grid md:grid-cols-12 gap-3">
              <p className="font-mono text-sm md:col-span-4 break-all">
                {layer.token}
              </p>
              <p className="font-mono text-[11px] text-gray-400 md:col-span-2">
                {layer.value}
              </p>
              <p className="text-xs text-gray-300 md:col-span-6">
                {layer.usage}
              </p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel
        id="shape"
        index="05 · Shape & Elevation"
        title="Bigger surfaces get softer corners"
        description="Buttons stay at 4px so they feel crisp. Project cards, which are the biggest thing on the site, go up to 12px. Shadow only turns up when a layer genuinely sits above another one."
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {radiusScale.map((radius) => (
            <div key={radius.token}>
              <div
                className={`h-24 bg-gradient-to-br from-teal-200 to-brand-teal ${radius.token}`}
              />
              <p className="font-mono text-sm mt-3">{radius.token}</p>
              <p className="font-mono text-[11px] text-gray-400">{radius.px}</p>
              <p className="text-xs text-gray-300 mt-2">{radius.usage}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {elevationScale.map((level) => (
            <div key={level.token}>
              <div
                className={`h-24 rounded-lg bg-[#1c282f] ${level.demo} flex items-center justify-center`}
              >
                <span className="font-mono text-[11px] text-gray-400">
                  {level.token}
                </span>
              </div>
              <p className="text-xs text-gray-300 mt-3">{level.usage}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-400 mt-8 max-w-3xl">
          On a background this dark a drop shadow barely registers, so tint does
          the lifting instead. Shadow survives in four places where something
          really is floating above the page: the sticky bar, the project cards,
          the toggle knob and the cookie banner.
        </p>
      </Panel>

      <Panel
        id="motion"
        index="06 · Motion"
        title="Four keyframes, and nothing else"
        description="Every animation on the site is one of four keyframes in globals.css. They all start paused, and only run once a parent picks up the .in-view class from an intersection observer. Nothing animates while it is off screen, and nothing replays when you scroll back up."
      >
        <MotionLab />

        <h3 className="text-xs font-bold tracking-wider uppercase text-gray-400 mt-12">
          Stagger recipes
        </h3>
        <div className="rounded-lg bg-brand-platinum bg-opacity-5 mt-5 divide-y divide-white divide-opacity-10">
          {staggerRecipes.map((recipe) => (
            <div key={recipe.context} className="p-5 grid md:grid-cols-12 gap-3">
              <p className="text-sm md:col-span-3">{recipe.context}</p>
              <p className="font-mono text-[11px] text-gray-400 md:col-span-3">
                {recipe.formula}
              </p>
              <p className="text-xs text-gray-300 md:col-span-6">
                {recipe.note}
              </p>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-400 mt-5 max-w-3xl">
          The divisor depends on how many things there are. A handful of
          testimonials divided by six gives a ripple you can actually see. Forty
          technology pills divided by sixteen keeps the whole thing under three
          seconds. The 0.5s on the end gives the section heading time to land
          first.
        </p>

        <h3 className="text-xs font-bold tracking-wider uppercase text-gray-400 mt-12">
          Interaction timing
        </h3>
        <div className="grid md:grid-cols-2 gap-5 mt-5">
          <Specimen
            label="duration-300"
            note="Colour, opacity and background"
            code="transition-colors duration-300 · transition-opacity duration-300"
          >
            <div className="flex flex-wrap gap-3">
              <span className="bg-brand-platinum bg-opacity-15 hover:bg-opacity-100 text-gray-100 hover:text-gray-900 rounded p-3 text-sm font-medium tracking-widest cursor-default transition-colors duration-300 group">
                <span className="inline-block rounded-full h-2.5 w-2.5 mr-2.5 bg-teal-400 group-hover:bg-brand-orange transition-colors duration-300" />
                Hover me
              </span>
            </div>
          </Specimen>

          <Specimen
            label="duration-200"
            note="Only the cookie switch uses this"
            code="transition duration-200 ease-in-out"
            align="center"
          >
            <ToggleDemo />
          </Specimen>
        </div>
      </Panel>

      <Panel
        id="components"
        index="07 · Components"
        title="Eight components, and a lot of composition"
        description="There is not much of a component layer here. Two layout wrappers, one motion wrapper, the block motif and the cookie consent stack. Everything else is those pieces arranged differently, which is why adding a new section takes about ten minutes."
      >
        <h3 className="text-xs font-bold tracking-wider uppercase text-gray-400">
          Buttons
        </h3>
        <div className="grid md:grid-cols-2 gap-5 mt-5">
          <Specimen
            label="Primary"
            note="One per screen"
            code="bg-gradient-to-br from-orange-400 to-brand-orange rounded px-5 py-3"
            align="center"
          >
            <button
              type="button"
              className="bg-gradient-to-br from-orange-400 to-brand-orange text-white rounded px-5 py-3 hover:opacity-75 transition-opacity duration-300"
            >
              Let&apos;s talk
            </button>
            <button
              type="button"
              className="bg-gradient-to-br from-orange-400 to-brand-orange text-white relative inline-flex items-center gap-x-1.5 rounded-md px-3 py-2 text-sm shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 hover:opacity-75 transition-opacity duration-300"
            >
              Nav variant
            </button>
          </Specimen>

          <Specimen
            label="Secondary & tertiary"
            note="Same shape, less urgency"
            code="from-zinc-400 to-zinc-600 · bg-gray-200 bg-opacity-30"
            align="center"
          >
            <button
              type="button"
              className="bg-gradient-to-br from-zinc-400 to-zinc-600 text-white rounded px-5 py-3 hover:opacity-75 transition-opacity duration-300"
            >
              Hire Me
            </button>
            <span className="bg-gray-200 bg-opacity-30 text-white rounded px-5 py-3 hover:bg-opacity-50 transition-colors duration-300 cursor-pointer">
              View
            </span>
          </Specimen>
        </div>

        <div className="mt-5">
          <Specimen
            label="Cookie buttons"
            note="The one light surface on the site"
            code="border-2 border-gray-800 · bg-white / bg-black · p-3"
          >
            <div className="bg-white border-2 border-black p-4 w-full max-w-xl">
              <p className="font-bold text-xl text-gray-900">
                We value your privacy
              </p>
              <p className="font-medium text-black text-sm mt-2">
                Square corners, hard borders, black on white. This is the one
                place I let the brand step aside. You recognise it as a cookie
                notice because it looks like every other cookie notice, and
                that is worth more here than looking like the rest of the site.
              </p>
              <div className="flex flex-col sm:flex-row gap-2 mt-4">
                <span className="flex-1 text-center text-base font-semibold border-2 border-gray-800 text-black p-3 cursor-pointer bg-white hover:bg-gray-200 transition-colors duration-300">
                  Customise
                </span>
                <span className="flex-1 text-center text-base font-semibold border-2 border-gray-800 text-black p-3 cursor-pointer bg-white hover:bg-gray-200 transition-colors duration-300">
                  Reject All
                </span>
                <span className="flex-1 text-center text-base font-semibold border-2 border-gray-800 text-white p-3 cursor-pointer bg-black hover:bg-gray-800 transition-colors duration-300">
                  Accept All
                </span>
              </div>
            </div>
          </Specimen>
        </div>

        <h3 className="text-xs font-bold tracking-wider uppercase text-gray-400 mt-12">
          Surfaces
        </h3>
        <div className="grid md:grid-cols-2 gap-5 mt-5">
          <Specimen
            label="Testimonial"
            note="platinum @ 5% · rounded-lg"
            code="bg-brand-platinum bg-opacity-5 rounded-lg p-5"
          >
            <figure className="bg-brand-platinum rounded-lg p-5 bg-opacity-5 w-full flex flex-col">
              <blockquote className="flex-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 448 512"
                  className="inline-block w-10 h-10 mb-3"
                  fill="url(#my-cool-gradient)"
                  aria-hidden="true"
                >
                  <path d="M0 216C0 149.7 53.7 96 120 96h8c17.7 0 32 14.3 32 32s-14.3 32-32 32h-8c-30.9 0-56 25.1-56 56v8h64c35.3 0 64 28.7 64 64v64c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V320 288 216zm256 0c0-66.3 53.7-120 120-120h8c17.7 0 32 14.3 32 32s-14.3 32-32 32h-8c-30.9 0-56 25.1-56 56v8h64c35.3 0 64 28.7 64 64v64c0 35.3-28.7 64-64 64H320c-35.3 0-64-28.7-64-64V320 288 216z" />
                </svg>
                <p className="text-sm mb-3">
                  A quiet container. The quote mark is an inline SVG filled from
                  the shared teal gradient, and the name underneath drops to
                  text-xs.
                </p>
              </blockquote>
              <div className="flex mt-5">
                <span className="h-8 w-8 mr-3 mt-1 rounded-full bg-brand-platinum bg-opacity-20 shrink-0" />
                <div>
                  <p>Attribution</p>
                  <p className="text-xs text-gray-400 font-medium">
                    Role - Company
                  </p>
                </div>
              </div>
            </figure>
          </Specimen>

          <Specimen
            label="Project card"
            note="Gradient over a 10% background image · rounded-xl"
            code="rounded-xl shadow-xl relative overflow-hidden md:min-h-[400px]"
          >
            <div className="rounded-xl shadow-xl w-full p-5 flex flex-col relative overflow-hidden bg-gradient-to-br from-indigo-300 to-slate-600">
              <div className="flex flex-col p-3">
                <h4
                  className={`${josefin.className} text-4xl font-semibold uppercase tracking-wide`}
                >
                  Project
                </h4>
                <p className="opacity-70 text-sm -mt-1 font-semibold tracking-wide uppercase">
                  Subtitle line
                </p>
                <h5 className="text-xs font-bold tracking-wider uppercase mt-5">
                  Technologies Used
                </h5>
                <div className="mt-2">
                  {["Next.js", "React", "Tailwind"].map((tech) => (
                    <span
                      key={tech}
                      className="inline-block text-sm mr-3 mb-3"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Specimen>

          <Specimen
            label="Contact tile"
            note="platinum @ 15%, flips on hover"
            code="hover:bg-opacity-100 hover:text-brand-black transition-all duration-300"
          >
            <div className="grid sm:grid-cols-2 gap-5 w-full">
              {["Email", "LinkedIn"].map((label) => (
                <span
                  key={label}
                  className="rounded-lg p-5 bg-brand-platinum bg-opacity-15 hover:bg-opacity-100 hover:text-brand-black transition-all duration-300 flex cursor-pointer"
                >
                  <span className="h-6 w-6 inline-block mr-3 rounded bg-current opacity-60" />
                  {label}
                </span>
              ))}
            </div>
          </Specimen>

          <Specimen
            label="Achievement heading"
            note="The rule takes the width of the text"
            code="<span className='bg-gradient-to-br from-teal-200 to-brand-teal h-1 rounded-full block' />"
          >
            <div className="w-full">
              <h4
                className={`${josefin.className} text-xl font-semibold mb-3 tracking-wide inline-block`}
              >
                Achievement title
                <span className="bg-gradient-to-br from-teal-200 to-brand-teal h-1 rounded-full block" />
              </h4>
              <p className="mb-3 text-sm text-gray-200">
                The heading is inline-block, so the rule underneath takes the
                width of the words rather than the whole column. A long title
                gets a long rule and a short one gets a short rule, with no
                measuring involved.
              </p>
            </div>
          </Specimen>
        </div>

        <h3 className="text-xs font-bold tracking-wider uppercase text-gray-400 mt-12">
          Navigation states
        </h3>
        <div className="mt-5">
          <Specimen
            label="Desktop link"
            note="Rest → hover → current"
            code="border-b-2 border-transparent → hover:border-gray-100"
          >
            <div className="bg-[#1c282f] rounded-lg p-5 w-full flex flex-wrap gap-8">
              <span className="inline-flex items-center border-b-2 border-transparent px-1 pt-1 text-sm font-medium text-gray-300 cursor-default">
                Rest
              </span>
              <span className="inline-flex items-center border-b-2 border-gray-100 px-1 pt-1 text-sm font-medium text-gray-100 cursor-default">
                Hover
              </span>
              <span className="inline-flex items-center border-b-2 border-brand-orange px-1 pt-1 text-sm font-medium text-white cursor-default">
                Current
              </span>
            </div>
          </Specimen>
        </div>
        <p className="text-sm text-gray-400 mt-5 max-w-3xl">
          The underline is always there and only changes colour, so nothing
          moves around when you hover. Orange marks whichever section you are
          reading. It is the only time that colour shows up outside a button,
          and I think it earns the exception.
        </p>

        <h3 className="text-xs font-bold tracking-wider uppercase text-gray-400 mt-12">
          Inventory
        </h3>
        <div className="rounded-lg bg-brand-platinum bg-opacity-5 mt-5 divide-y divide-white divide-opacity-10">
          {componentInventory.map((component) => (
            <div key={component.name} className="p-5 grid md:grid-cols-12 gap-3">
              <p className="text-sm font-semibold md:col-span-3">
                {component.name}
              </p>
              <p className="font-mono text-[11px] text-gray-400 md:col-span-5 break-all">
                {component.path}
              </p>
              <p className="text-xs text-gray-300 md:col-span-4">
                {component.note}
              </p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel
        id="iconography"
        index="08 · Iconography"
        title="Font Awesome, plus one shared gradient"
        description="Icons come from Font Awesome 6, using the solid, regular and brand sets. When an icon needs to carry brand colour instead of currentColor, I inline the path and fill it from a gradient declared once at the top of the page."
      >
        <div className="grid md:grid-cols-2 gap-5">
          <Specimen
            label="Sizes"
            note="Four of them"
            code="h-4 w-4 inline · h-6 w-6 controls · h-8 w-8 avatars · h-10 w-10 display"
          >
            <div className="flex items-end gap-6">
              {[
                { size: "h-4 w-4", label: "16" },
                { size: "h-6 w-6", label: "24" },
                { size: "h-8 w-8", label: "32" },
                { size: "h-10 w-10", label: "40" },
              ].map((icon) => (
                <div key={icon.label} className="text-center">
                  <span
                    className={`${icon.size} block rounded bg-brand-platinum bg-opacity-30`}
                  />
                  <span className="font-mono text-[11px] text-gray-400 mt-2 block">
                    {icon.label}
                  </span>
                </div>
              ))}
            </div>
          </Specimen>

          <Specimen
            label="Gradient fill"
            note="Declared once at the top of the page"
            code={'fill="url(#my-cool-gradient)"'}
          >
            <div className="flex items-center gap-6">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 384 512"
                fill="url(#my-cool-gradient)"
                className="h-10 w-10"
                aria-hidden="true"
              >
                <path d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z" />
              </svg>
              <p className="text-xs text-gray-300">
                A zero-size SVG at the top of the page holds one linearGradient.
                Any icon can point at it by id, so the teal ramp is defined once
                instead of once per icon.
              </p>
            </div>
          </Specimen>
        </div>

        <div className="mt-5">
          <Specimen
            label="The block motif"
            note="components/animated/Blocks.js · opacity-10"
            code="6 columns × variable height · animationDelay: block × 2 + 1s"
          >
            <p className="text-xs text-gray-300 max-w-2xl">
              The stepped blocks in the hero are the closest thing this site has
              to a logo. Six columns of white bars at 10% opacity, each with a
              delay I set by hand, dropping in from above and settling with a
              5px overshoot. It is pointer-events-none and has no text in it, so
              it fills the corner without getting in anyone&apos;s way.
            </p>
          </Specimen>
        </div>
      </Panel>

      <Panel
        id="accessibility"
        index="09 · Accessibility"
        title="Contrast against the lightest background"
        description="These are measured against #101C24, the lightest point of the background. Since the page darkens as you scroll, every pairing here only gets better further down."
      >
        <div className="rounded-lg bg-brand-platinum bg-opacity-5 divide-y divide-white divide-opacity-10">
          {contrastPairs.map((row) => (
            <div key={row.pair} className="p-5 flex flex-wrap items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full shrink-0 bg-gradient-to-br from-teal-200 to-brand-teal" />
              <p className="text-sm flex-1 min-w-[200px]">{row.pair}</p>
              <p className="font-mono text-sm text-gray-300 w-20">
                {row.ratio}
              </p>
              <p className="text-xs font-bold tracking-wider uppercase w-32 text-right text-gray-300">
                {row.level}
              </p>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-400 mt-5 max-w-3xl">
          gray-400 is as quiet as the palette goes, and at 6.8:1 it still clears
          AA for body text. The faintest thing on the page is still meant to be
          read.
        </p>

        <div className="grid md:grid-cols-2 gap-5 mt-12">
          {accessibilityPractices.map((practice, index) => (
            <div
              key={practice.title}
              className="rounded-lg bg-brand-platinum bg-opacity-5 p-5 md:p-8 in-up"
              style={{ animationDelay: `${index / 8 + 0.3}s` }}
            >
              <h3
                className={`${josefin.className} text-xl font-semibold tracking-wide inline-block`}
              >
                {practice.title}
                <span className="bg-gradient-to-br from-teal-200 to-brand-teal h-1 rounded-full block mt-2" />
              </h3>
              <p className="text-sm text-gray-200 mt-5">{practice.detail}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel
        id="governance"
        index="10 · Governance"
        title="How this changes"
        description="Rules for adding to any of the above, and where a change has to be made for it to stick."
      >
        <div className="grid md:grid-cols-3 gap-5">
          <Specimen label="Adding a colour" note="Three steps, in order">
            <ol className="text-sm text-gray-200 flex flex-col gap-4 list-none">
              <li>
                <span className="font-mono text-[11px] text-gray-400 block">
                  01
                </span>
                Add it to{" "}
                <span className="font-mono text-[11px]">
                  tailwind.config.js
                </span>{" "}
                under theme.extend.colors.brand. No hex values go straight into
                a component.
              </li>
              <li>
                <span className="font-mono text-[11px] text-gray-400 block">
                  02
                </span>
                Write down what it is for on this page. A colour with no job
                attached to it will get used for something else within a month.
              </li>
              <li>
                <span className="font-mono text-[11px] text-gray-400 block">
                  03
                </span>
                Measure it against the background at #101C24 and put the ratio
                in the contrast table above.
              </li>
            </ol>
          </Specimen>

          <Specimen label="Adding a card gradient" note="Map and content have to agree">
            <div className="text-sm text-gray-200 flex flex-col gap-4">
              <p>
                Card gradients are keyed by a string on each project in
                src/content/projects.js, so adding one means a new entry in the
                backgrounds map in Projects.js and a matching value there.
              </p>
              <p className="text-xs text-gray-300">
                Tailwind scans source files for literal class names, so the
                classes have to be written out in full in that map. Building
                them with string interpolation compiles to nothing at all.
              </p>
            </div>
          </Specimen>

          <Specimen label="Adding motion" note="Reuse before adding">
            <div className="text-sm text-gray-200 flex flex-col gap-4">
              <p>
                New entrances should reuse in-up, in-up-right or in-right. If
                you want a fifth keyframe, work out first why the three you
                already have will not do.
              </p>
              <p className="text-xs text-gray-300">
                Whatever you add has to start paused and wait for .in-view,
                otherwise it will play off screen and nobody will ever see it.
              </p>
            </div>
          </Specimen>
        </div>

        <div className="rounded-lg bg-brand-platinum bg-opacity-5 p-5 md:p-8 mt-5">
          <h3
            className={`${josefin.className} text-xl font-semibold tracking-wide inline-block`}
          >
            Where all of this lives
            <span className="bg-gradient-to-br from-teal-200 to-brand-teal h-1 rounded-full block mt-2" />
          </h3>
          <div className="grid md:grid-cols-2 gap-x-10 gap-y-4 mt-5">
            {[
              {
                path: "tailwind.config.js",
                note: "The brand colours. The only file with a brand hex in it.",
              },
              {
                path: "src/app/globals.css",
                note: "Background variables, the four keyframes, and the .in-view rule that releases them.",
              },
              {
                path: "src/app/fonts.js",
                note: "The two typefaces, loaded through next/font.",
              },
              {
                path: "src/components/design-system/tokens.js",
                note: "The data behind this page, kept in step with the three files above.",
              },
            ].map((file) => (
              <div key={file.path}>
                <p className="font-mono text-sm break-all">{file.path}</p>
                <p className="text-xs text-gray-300 mt-1">{file.note}</p>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      <Footer />
    </>
  );
}
