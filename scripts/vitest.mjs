// VS Code on Windows can open the project as "c:\" instead of "C:\". Vitest then
// loads itself twice and every test fails, so start it from the canonical path.
import { realpathSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = realpathSync.native(process.cwd());
process.chdir(root);
await import(pathToFileURL(join(root, "node_modules/vitest/vitest.mjs")).href);
