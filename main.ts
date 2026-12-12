import fs from "node:fs";
import path from "node:path";

const TEXT =
  "BR540: 10ml alc,20 ambroxan,6 saffron,6 jasmine abs,6 amberwood,3 ambergris,3 fir,3 cedar,3 sugar,2 oakmoss. Order: solids,resins,lights. 48h rest,1:4 dilute,6wk macerate. Dab pulses; cold,dark.";

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
const length = [...TEXT].length;

if (length < 1 || length > 199) {
  console.error(`invalid length: ${length} (must be 1-199)`);
  process.exit(1);
}

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, TEXT + "\n", "utf8");

console.log(length);
console.log(TEXT);