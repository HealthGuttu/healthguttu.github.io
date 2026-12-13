import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import type { Article, Category, Host, Settings, Video } from "./types";

/**
 * Static-site storage: everything lives in plain JSON files inside /data.
 * Edit them (on github.com or locally), commit, and GitHub Actions rebuilds the site.
 */
const DATA_DIR = path.join(process.cwd(), "data");

async function readJson<T>(name: string, fallback: T): Promise<T> {
  try {
    return JSON.parse(await fs.readFile(path.join(DATA_DIR, `${name}.json`), "utf8")) as T;
  } catch (e: any) {
    if (e?.code === "ENOENT") return fallback;
    throw new Error(`data/${name}.json is not valid JSON — ${e?.message ?? e}`);
  }
}

export const listArticles = () => readJson<Article[]>("articles", []);
export const listVideos = () => readJson<Video[]>("videos", []);
export const listCategories = async () => (await readJson<Category[]>("categories", [])).sort((a, b) => a.order - b.order);
export const listHosts = async () => (await readJson<Host[]>("hosts", [])).sort((a, b) => a.order - b.order);
export const getSettings = () => readJson<Settings>("settings", {} as Settings);
