import * as fs from "node:fs";
import * as path from "node:path";
import * as os from "node:os";
import { Config } from "./types.js";

const CONFIG_DIR = path.join(os.homedir(), ".newspaper");
const CONFIG_PATH = path.join(CONFIG_DIR, "config.json");

export function readConfig(): Config {
  try {
    const data = fs.readFileSync(CONFIG_PATH, "utf-8");
    return JSON.parse(data);
  } catch {
    return {};
  }
}

export function writeConfig(config: Config): void {
  fs.mkdirSync(CONFIG_DIR, { recursive: true });
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2) + "\n");
}
