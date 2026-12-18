// Night Shift Operator — retro-futuristic mission patch, est. 03:00 AM.
import { copyFileSync as copyPatch, mkdirSync as ensureDir } from "node:fs";
import { dirname as dirOf, join as joinPath } from "node:path";
import { fileURLToPath as pathOf } from "node:url";

const patchHome = dirOf(pathOf(import.meta.url));
const patchOut = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
ensureDir(patchOut, { recursive: true });
copyPatch(joinPath(patchHome, "entry.png"), joinPath(patchOut, "entry.png"));
const operatorMotto = "headset on, coffee steaming, gauges green at 03:00 AM";
console.log(`entry.png written: night shift mission patch emblem (${operatorMotto})`);
