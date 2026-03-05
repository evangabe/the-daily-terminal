import { execFile } from "node:child_process";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { Article, ArticleContent } from "./types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BINARY_PATH = path.join(__dirname, "..", "..", "bin", "newspaper-server");

export function fetchFullArticle(url: string): Promise<ArticleContent> {
  return new Promise((resolve, reject) => {
    execFile(BINARY_PATH, ["fetch-article", url], (error, stdout, stderr) => {
      if (error) {
        try {
          const errObj = JSON.parse(stderr);
          reject(new Error(errObj.error));
        } catch {
          reject(new Error(stderr || error.message));
        }
        return;
      }

      try {
        resolve(JSON.parse(stdout));
      } catch {
        reject(new Error("Failed to parse article response"));
      }
    });
  });
}

export function fetchArticles(section: string = "home"): Promise<Article[]> {
  return new Promise((resolve, reject) => {
    execFile(BINARY_PATH, [section], (error, stdout, stderr) => {
      if (error) {
        try {
          const errObj = JSON.parse(stderr);
          reject(new Error(errObj.error));
        } catch {
          reject(new Error(stderr || error.message));
        }
        return;
      }

      try {
        const data = JSON.parse(stdout);
        resolve(data.articles);
      } catch {
        reject(new Error("Failed to parse response from server"));
      }
    });
  });
}
