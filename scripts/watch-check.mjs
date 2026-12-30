import { spawnSync } from "node:child_process";

// rsvelte typecheck runs once. Node restarts this script when project files change.
const result = spawnSync(process.execPath, ["--run", "check"], { stdio: "inherit" });
process.exitCode = result.status ?? 1;
