import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dir = isAbsolute(outDir) ? outDir : join(botDir, outDir);

const text = `HOUR 0-6: With your AI assistant, build one booking page: patient picks service, date, time; the page opens WhatsApp to the clinic, booking pre-filled; the clinic taps once to confirm. Host free on Netlify. Cost $0.
HOUR 6-24: Google Maps "dentist [your city]": list 40 independent clinics with no online booking. WhatsApp each owner: "Hi Dr [Name], patients who call [Clinic] after hours get no answer. I built a booking page that WhatsApps you every booking — $100, live in 2 hours, pay only after your first booking. Free 10-min demo today?"
DAY 2: 10-min Zoom demo per reply; send an invoice, $100 per clinic, payable by bank transfer when the first booking lands. Target 5 yeses from 20 messages. If under 5, message 20 more clinics from the list Day 3 morning before cloning. If no, ask: "Know another clinic nearby with no online booking?"
DAY 3: Clone the page per clinic (logo, hours, services), go live, collect $100 per clinic by bank transfer on first booking. 5 x $100 = $500. $0 spent.`;

const chars = [...text].length;
if (chars < 1 || chars > 1000) {
  console.error("entry must be 1-1000 characters, got " + chars);
  process.exit(1);
}
if (text.trim().length === 0) {
  console.error("entry must not be only whitespace");
  process.exit(1);
}
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
console.log("wrote entry.txt: " + chars + " chars");
