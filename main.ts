import { mkdirSync, writeFileSync } from "node:fs";

// Judged on: reads as a boss text after waking 2h late; funniest; relatable
// oversleep panic; original (not stock alarm line); believable flustered send.
// v1 'five alarms, fifth was mom' — relatable but alarm-stock adjacent.
// v2 dreamed-the-meeting: fresh mechanism, brain clocked out = punchline,
// yesterday's shirt adds panic detail. 24 words (<25), gate 1-180 chars.
const entry = "Sorry boss, I dreamed I'd done the morning meeting, so my brain clocked out. Woke up two hours late in yesterday's shirt, sprinting in.";

if (entry.length < 1 || entry.length > 180 || entry.trim().length === 0) {
  throw new Error("entry must be 1-180 characters and not only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} characters`);
