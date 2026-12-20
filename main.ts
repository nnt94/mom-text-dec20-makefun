// Mom Just Learned to Text: The One-Liner — make.fun one-liner entry
// "Hello Comma, This Is Your Mother".
// Motif scan of 69 field titles (live 07:09 VN 20/12/2026, field growing
// fast minutes after opening): the crowded clusters are caps-lock /
// all-caps shouting ("Caps Lock Is Stuck", "HI HONEY ITS MOM YELLING",
// lowercase-is-whispering), group-chat accidents (surprise party spoiled
// to the family chat, favorite-child broadcast to the wrong kid, "why is
// everyone typing/reading this"), delivered-but-no-reply and read
// receipts, church-group mishaps, unsend panic, and autocorrect swaps.
// So this entry changes the comedy mechanism entirely: no shouting, no
// wrong chat, no autocorrect. Mom has just found the microphone button
// and dictates her first text out loud — carefully pronouncing every
// punctuation mark, because that is how you tell the phone what to type,
// and finishing by saying "send" to the phone like a command it obeys.
// The formal "this is your mother" opener, the flat dinner logistics
// ("bring ice") and the spoken "period send" ending make it instantly
// recognisable as a first-ever dictated text, in one line under the
// 120-character gate.
// Revision pass (20/12/2026): re-read against the crowded clusters and
// kept the line unchanged at 107/120 characters — "this is your mother"
// is the formal dictation opener no caps-lock or group-chat line uses,
// "bring ice" is the mundane mom-logistics detail that grounds it, and
// the closing spoken "period send" is the punchline, so no word was cut
// and no real punctuation was added: the missing commas and periods are
// the joke, because she said them instead of typing them.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Hello comma this is your mother period dinner is Sunday at six period bring ice period love Mom period send";

// Gate: a single line of at most 120 characters.
const LIMIT = 120;
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}
if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line is ${line.length} characters, gate allows 1-${LIMIT}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} characters, 1 line -> ${out})`);
