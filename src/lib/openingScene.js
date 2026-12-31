import {
  emptyPlatform,
  help,
  lane,
  later,
  notHere,
  platform,
  things,
  trainHeardFromLane,
  trainLeaves,
} from "@/content/openingScene";

const story = (text) => ({ kind: "story", text });
const note = (text) => ({ kind: "note", text });
const room = (name, text) => [{ kind: "room", text: name }, story(text)];

// Answers one typed command. `trainHere` is only true for the first turn, as in
// the game, where the train leaves after whatever you do first.
export function answer(input, trainHere) {
  const words = input
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/[^a-z' ]/g, " ")
    .trim()
    .replace(/\s+/g, " ");
  const turn = (lines) => ({
    lines: trainHere ? [...lines, story(trainLeaves)] : lines,
    trainHere: false,
  });

  if (/^(go |walk )?(to )?(the )?(north|n|lane|path)$/.test(words)) {
    const lines = lane.flatMap((text) => room("The lane", text));
    if (trainHere) lines.push(story(trainHeardFromLane));
    return { lines, trainHere: false, done: true };
  }
  if (/^(look|l|look around)$/.test(words)) {
    return turn(room("Platform", trainHere ? platform : emptyPlatform));
  }
  if (/^(wait|z)$/.test(words)) return turn([story("Time passes.")]);
  if (/^(help|hint)$/.test(words)) return { lines: [note(help)], trainHere };
  if (/^(inventory|i|carrying)$/.test(words)) {
    return { lines: [note("You are carrying a letter.")], trainHere };
  }

  const name = words.replace(/^(look at|look|l|examine|x|read) /, "").replace(/^(the|a|my) /, "");
  const thing = things.find(({ names }) => names.includes(name));
  if (!thing) return { lines: [note(later)], trainHere };
  if (thing.needsTrain && !trainHere) return { lines: [note(notHere)], trainHere };
  return turn(thing.reply.map(story));
}
