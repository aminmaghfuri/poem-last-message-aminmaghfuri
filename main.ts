import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const poem = `I wrote it straight, then softened every line,
struck the line where I said I missed your voice.
The light fell slantwise through the kitchen blind
and found your empty chair, and there it stopped.
By draft eleven it was only weather:
hope you're well, the spring came late this year.
The words slipped through my fingers like frayed thread.
The light had gone, and left the chair in the dark.
So I began again, and wrote it true —
the long walk home, the key, the quiet stair,
the kettle clicking on at half past two,
the empty hook, the cold, the folded chair.
My thumb hung over send, and would not press.
I watched the cursor blink. The morning broke.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), poem, "utf8");
