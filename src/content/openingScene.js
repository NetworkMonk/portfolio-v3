// The first scene of The Last Blossom. Apart from `later` and `help`,
// every reply is word for word what the game says. If the story changes, change it here too.
export const intro = [
  "Three days ago a letter came from your sister Hana. The rain had got to it before you did. Half the words are gone, but the ones that are left were enough to put you on a train.",
  "You step down from the evening train with the letter in your pocket.",
];

export const platform =
  "The platform is a strip of planks under one lamp, pale with fallen petals. Behind you the train stands with its doors open, ticking as it cools. A path climbs north to a lane hung with paper lanterns. Someone up there is beating a drum, slowly, with all night to do it in.";

export const emptyPlatform =
  "The platform is empty. The rails shine for a little way under the lamp and then they don't. There's a bench, and a timetable in a frame. The path goes north to the lane.";

export const trainLeaves =
  "The doors close. The train pulls out, and the last lit window slides past you and into the dark.";

export const lane = [
  "Paper lanterns hang in two long rows, and the whole village seems to be out walking under them. To the west a tea house has its door propped open. Across from it, to the east, a workshop glows orange. The lane runs north, uphill, to a blossom tree bigger than any of the houses.",
];

export const trainHeardFromLane =
  "Behind you the train pulls out. You hear it for longer than you'd expect.";

export const things = [
  {
    names: ["train", "carriage", "last carriage", "window", "woman", "grey coat"],
    needsTrain: true,
    reply: [
      "Lit windows, most of them empty. In the last carriage there's a woman in a grey coat. She turns away from the glass just as you look up.",
    ],
  },
  {
    names: ["timetable", "frame"],
    reply: [
      "One line of it matters. The evening train arrives at 6.40 and leaves at 6.41. After that there's nothing until morning.",
    ],
  },
  {
    names: ["letter", "hana's letter"],
    reply: [
      "Hana's handwriting leans forward, the way it always has, as though it's late for something. The rain has taken the rest.",
      "Please ░░░░░ come ░░ bring me home.",
      "When the lanterns are lit, ░░░░ ░░ ░░░░░░░ on the evening train.",
      "I want one ░░░░ night here ░░░░░░ ░░░░░░░░░ ░░░.",
      "If you come ░░░░░░ ░░░░░ follow me. ░░░░ ░░░░.",
    ],
  },
  {
    names: ["bench", "seat"],
    reply: [
      "A plain bench, facing the rails. Somebody has sat here lately: there's a clear patch in the petals.",
    ],
  },
  {
    names: ["lamp", "moths"],
    reply: ["Moths have found it, whatever the weather."],
  },
  { names: ["rails", "tracks"], reply: ["They go on south without you."] },
  {
    names: ["drum"],
    reply: [
      "You can't see it from here. It sounds like a big one, and a patient player.",
    ],
  },
  {
    names: ["petals", "planks"],
    reply: ["Pink where the lamp reaches them, and grey where it doesn't."],
  },
  { names: ["steps"], reply: ["Worn steps, going up. It isn't far."] },
];

export const notHere = "You can't see the train from here.";
export const later = "This page only knows the first few minutes. Try that in the full game.";
export const help =
  "Try LOOK, LOOK AT TRAIN, READ LETTER or WAIT. When you're ready to leave the platform, go NORTH.";
