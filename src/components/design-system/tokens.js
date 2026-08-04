// Single source of truth for the documented design system.
// Values are read from tailwind.config.js, globals.css and the shipped components,
// so this file describes what the site actually renders, not an aspiration.

export const brandColours = [
  {
    name: "Brand Black",
    token: "brand.black",
    value: "#010A14",
    swatchClass: "bg-brand-black",
    usage:
      "The text colour whenever something light sits on top, like a contact tile you have hovered.",
    contrast: "19.9:1 on white",
  },
  {
    name: "Brand Orange",
    token: "brand.orange",
    value: "#EE6123",
    swatchClass: "bg-brand-orange",
    usage:
      "The call to action colour. It only ever shows up as the dark end of a gradient, and only on one thing per screen.",
  },
  {
    name: "Brand Teal",
    token: "brand.teal",
    value: "#028090",
    swatchClass: "bg-brand-teal",
    usage:
      "The friendly accent. Availability, quote marks, the rule under an achievement heading.",
    contrast: "4.7:1 with white",
  },
  {
    name: "Brand Platinum",
    token: "brand.platinum",
    value: "#D9D9D9",
    swatchClass: "bg-brand-platinum",
    usage:
      "Almost never used at full strength. I drop it to 5% or 15% and build surfaces out of the background.",
    contrast: "12.3:1 on base",
  },
  {
    name: "Brand White",
    token: "brand.white",
    value: "#FFFFFF",
    swatchClass: "bg-brand-white",
    usage: "Default text colour, plus the cookie banner and the hero blocks.",
    contrast: "17.3:1 on base",
  },
];

export const surfaceColours = [
  {
    name: "Canvas Start",
    token: "--background-start-rgb",
    value: "#101C24",
    swatchClass: "bg-[#101C24]",
    usage: "The top of the page gradient, and the colour most text sits on.",
    contrast: "17.3:1 with white",
  },
  {
    name: "Canvas End",
    token: "--background-end-rgb",
    value: "#06080C",
    swatchClass: "bg-[#06080C]",
    usage: "The bottom of that same gradient. The page gets darker as you go.",
    contrast: "20.0:1 with white",
  },
  {
    name: "Chrome",
    token: "bg-[#1c282f]/90",
    value: "#1C282F",
    swatchClass: "bg-[#1c282f]",
    usage: "Only the nav bar uses this, at 90% with a blur behind it.",
    contrast: "15.4:1 with white",
  },
  {
    name: "Raised",
    token: "brand.platinum @ 5%",
    value: "≈ #1A252D",
    swatchClass: "bg-[#1A252D]",
    usage: "Testimonial cards. You can only just make out the edge of one.",
    contrast: "Quiet container",
  },
  {
    name: "Interactive",
    token: "brand.platinum @ 15%",
    value: "≈ #2E383F",
    swatchClass: "bg-[#2E383F]",
    usage: "Anything clickable that isn't a button. Tech pills, contact tiles.",
    contrast: "Goes to 100% on hover",
  },
];

export const textColours = [
  {
    name: "Primary",
    token: "text-white",
    value: "#FFFFFF",
    swatchClass: "bg-white",
    usage: "Headings and hero copy.",
    contrast: "17.3:1",
  },
  {
    name: "Body",
    token: "text-gray-200",
    value: "#E5E7EB",
    swatchClass: "bg-gray-200",
    usage: "Longer paragraphs, like the ones in Achievements.",
    contrast: "14.0:1",
  },
  {
    name: "Navigation",
    token: "text-gray-300",
    value: "#D1D5DB",
    swatchClass: "bg-gray-300",
    usage: "Desktop nav links, which brighten to gray-100 on hover.",
    contrast: "10.2:1",
  },
  {
    name: "Muted",
    token: "text-gray-400",
    value: "#9CA3AF",
    swatchClass: "bg-gray-400",
    usage: "Section intros and small print. The only quiet tone I use.",
    contrast: "6.8:1",
  },
];

export const gradients = [
  {
    name: "Action",
    classes: "bg-gradient-to-br from-orange-400 to-brand-orange",
    stops: "#FB923C → #EE6123",
    usage: "Primary buttons, and nothing else. If you see it, press it.",
  },
  {
    name: "Affirmative",
    classes: "bg-gradient-to-br from-teal-200 to-brand-teal",
    stops: "#99F6E4 → #028090",
    usage: "The availability dot, and the rule under achievement headings.",
  },
  {
    name: "Secondary",
    classes: "bg-gradient-to-br from-zinc-400 to-zinc-600",
    stops: "#A1A1AA → #52525B",
    usage:
      "The second button in the hero. Same shape as the orange one, without the urgency.",
  },
  {
    name: "Icon Fill",
    classes: "bg-gradient-to-br from-teal-200 to-brand-teal",
    stops: "#99F6E4 → #028090",
    usage:
      "One linearGradient sits at the top of the page with an id on it, and any SVG icon can fill from it.",
  },
];

export const cardGradients = [
  { key: "green-teal", classes: "bg-gradient-to-br from-green-300 to-teal-600" },
  { key: "blue-cyan", classes: "bg-gradient-to-br from-blue-300 to-cyan-600" },
  {
    key: "green-emerald",
    classes: "bg-gradient-to-br from-green-300 to-emerald-600",
  },
  {
    key: "orange-amber",
    classes: "bg-gradient-to-br from-orange-300 to-amber-600",
  },
  { key: "gray-zinc", classes: "bg-gradient-to-br from-gray-300 to-zinc-600" },
  {
    key: "purple-violet",
    classes: "bg-gradient-to-br from-purple-300 to-violet-600",
  },
  { key: "cyan-lime", classes: "bg-gradient-to-br from-cyan-300 to-lime-600" },
  {
    key: "indigo-slate",
    classes: "bg-gradient-to-br from-indigo-300 to-slate-600",
  },
  { key: "red-rose", classes: "bg-gradient-to-br from-red-300 to-rose-600" },
];

export const typeScale = [
  {
    token: "text-6xl",
    size: "60px",
    face: "Josefin Sans",
    weight: "700",
    tracking: "tracking-wide",
    role: "The page title. There is only ever one.",
    sample: "Hi I'm James!",
    sampleClass: "text-4xl sm:text-6xl font-bold tracking-wide",
    display: true,
  },
  {
    token: "text-4xl",
    size: "36px",
    face: "Montserrat / Josefin Sans",
    weight: "600",
    tracking: "tracking-wide",
    role: "The line under the hero title, and project names in uppercase Josefin.",
    sample: "A Senior Full-Stack Developer",
    sampleClass: "text-2xl sm:text-4xl font-semibold tracking-wide",
    display: false,
  },
  {
    token: "text-3xl",
    size: "30px",
    face: "Josefin Sans",
    weight: "400",
    tracking: "tracking-wider",
    role: "Section headings. These are what you scan for.",
    sample: "Testimonials",
    sampleClass: "text-3xl tracking-wider",
    display: true,
  },
  {
    token: "text-xl",
    size: "20px",
    face: "Josefin Sans",
    weight: "600",
    tracking: "tracking-wide",
    role: "The wordmark, achievement titles, dialog titles.",
    sample: "James Plant",
    sampleClass: "text-xl font-semibold tracking-wide",
    display: true,
  },
  {
    token: "text-base",
    size: "16px",
    face: "Montserrat",
    weight: "400 / 600",
    tracking: "none",
    role: "Mobile nav links and the cookie buttons.",
    sample: "Accept All",
    sampleClass: "text-base font-semibold",
    display: false,
  },
  {
    token: "text-sm",
    size: "14px",
    face: "Montserrat",
    weight: "400 / 500",
    tracking: "none",
    role: "Does most of the work. Body copy, nav links, pills, project summaries.",
    sample: "Some of the projects I've had the pleasure of being a part of.",
    sampleClass: "text-sm",
    display: false,
  },
  {
    token: "text-xs",
    size: "12px",
    face: "Montserrat",
    weight: "700",
    tracking: "tracking-wider",
    role: "Small uppercase labels inside cards, and the names under testimonials.",
    sample: "Technologies Used",
    sampleClass: "text-xs font-bold tracking-wider uppercase",
    display: false,
  },
];

export const spacingScale = [
  { token: "gap-2", px: "8px", usage: "Rows of the hero block motif" },
  { token: "p-3 / gap-3", px: "12px", usage: "Pill padding and icon offsets" },
  { token: "gap-4", px: "16px", usage: "The footer social row" },
  { token: "p-5 / gap-5 / my-5", px: "20px", usage: "Card padding and the gap between sections" },
  { token: "gap-10 / mt-10", px: "40px", usage: "Grid gutters and bigger breaks" },
  { token: "md:p-10", px: "40px", usage: "Section padding above 768px" },
];

export const radiusScale = [
  { token: "rounded", px: "4px", usage: "Buttons. The tightest corner in the set." },
  { token: "rounded-md", px: "6px", usage: "Navigation controls." },
  { token: "rounded-lg", px: "8px", usage: "Testimonial and contact cards." },
  { token: "rounded-xl", px: "12px", usage: "Project cards, the biggest thing on the page." },
  { token: "rounded-full", px: "999px", usage: "Status dots, toggles, gradient rules." },
];

export const elevationScale = [
  { token: "shadow-sm", usage: "The nav call to action", demo: "shadow-sm" },
  { token: "shadow", usage: "The nav bar and the toggle knob", demo: "shadow" },
  { token: "shadow-lg", usage: "The cookie banner and dialog", demo: "shadow-lg" },
  { token: "shadow-xl", usage: "Project cards", demo: "shadow-xl" },
];

export const breakpoints = [
  { token: "base", width: "0–639px", behaviour: "One column. The nav collapses into a disclosure." },
  { token: "sm", width: "≥ 640px", behaviour: "The contact grid splits into two columns." },
  { token: "md", width: "≥ 768px", behaviour: "Projects and achievements go two up, and sections pick up 40px of padding." },
  { token: "lg", width: "≥ 1024px", behaviour: "The hero splits into two columns and testimonials go three across." },
];

export const motionTokens = [
  {
    name: "in-up",
    keyframe: "translateY(50px) → 0",
    duration: "1s",
    usage: "Cards arriving in a grid. Testimonials, tech pills, contact tiles.",
    demoClass: "in-up",
  },
  {
    name: "in-up-right",
    keyframe: "translate(-50px, 50px) → 0",
    duration: "1s",
    usage: "Headings and hero copy. The diagonal makes it feel less abrupt.",
    demoClass: "in-up-right",
  },
  {
    name: "in-right",
    keyframe: "translateX(-50px) → 0",
    duration: "1s",
    usage: "Sitting spare, for horizontal reveals.",
    demoClass: "in-right",
  },
  {
    name: "animated-block",
    keyframe: "translateY(-150px) → +5px → 0",
    duration: "2s",
    usage: "The hero block motif. Drops in, overshoots, settles.",
    demoClass: "animated-block",
  },
];

export const staggerRecipes = [
  { context: "Hero sequence", formula: "0s, 0.5s, 1s, 1.5s", note: "Set by hand. Portrait, title, location, button." },
  { context: "Testimonials", formula: "index / 6 + 0.5s", note: "About 167ms apart, so it ripples across three columns." },
  { context: "Contact tiles", formula: "index / 8 + 0.5s", note: "About 125ms apart." },
  { context: "Technology pills", formula: "index / 16 + 0.5s", note: "About 62ms. There are forty of them, so anything slower drags." },
  { context: "Block motif", formula: "(delay × 2) + 1s", note: "Indexed by column, so it builds from the left." },
];

export const zLayers = [
  { token: "-z-10", value: "-10", usage: "The background image on a project card" },
  { token: "z-50", value: "50", usage: "The sticky nav" },
  { token: "style={{ zIndex: 2000 }}", value: "2000", usage: "The cookie banner and dialog, which have to clear everything else" },
];

export const contrastPairs = [
  { pair: "White on Canvas Start", ratio: "17.3:1", level: "AAA" },
  { pair: "Brand Black on White (cookie banner)", ratio: "19.9:1", level: "AAA" },
  { pair: "gray-200 on Canvas Start", ratio: "14.0:1", level: "AAA" },
  { pair: "Brand Platinum on Canvas Start", ratio: "12.3:1", level: "AAA" },
  { pair: "gray-300 on Chrome", ratio: "10.2:1", level: "AAA" },
  { pair: "gray-400 on Canvas Start", ratio: "6.8:1", level: "AA" },
  { pair: "White on Brand Teal", ratio: "4.7:1", level: "AA" },
];
