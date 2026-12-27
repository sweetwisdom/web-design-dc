import { lstat, mkdir, readFile, realpath, rename, rm, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { randomUUID } from "node:crypto";

function entry(path) {
  return lstat(path).catch((error) => {
    if (error.code !== "ENOENT") throw error;
  });
}

async function skillDirectory(base, names, create) {
  let path = await realpath(base);
  for (const name of names) {
    path = join(path, name);
    if (create) await mkdir(path).catch((error) => {
      if (error.code !== "EEXIST") throw error;
    });
    const existing = await entry(path);
    if (!existing && !create) return null;
    if (!existing?.isDirectory()) throw Error(`Skill 安装目录必须是真实目录，且不能是链接。路径为 ${path}`);
  }
  return path;
}

const skillFolders = [".agents", "skills", "ordesign"];
const normalized = (bytes) => bytes.toString("utf8").replaceAll("\r\n", "\n");

function skillFiles(target) {
  return Promise.all(["start.mjs", "SKILL.md"].map(async (name) => {
    const path = join(target, name);
    const existing = await entry(path);
    if (existing && !existing.isFile()) throw Error(`Skill 安装文件已被占用。路径为 ${path}`);
    const source = await readFile(new URL(name, import.meta.url));
    const current = existing && existing.size <= source.length * 2 &&
      normalized(await readFile(path)) === normalized(source);
    return { name, path, source, exists: !!existing, current };
  }));
}

export async function readSkillStatus({ base = homedir() } = {}) {
  const target = await skillDirectory(base, skillFolders, false);
  if (!target) return "missing";
  const files = await skillFiles(target);
  if (files.every((file) => file.current)) return "installed";
  if (files.every((file) => file.exists)) return "update";
  return files.some((file) => file.exists) ? "incomplete" : "missing";
}

export async function installSkill({ base = homedir(), skillsDir } = {}) {
  if (skillsDir) await mkdir(skillsDir, { recursive: true });
  const target = skillsDir
    ? await skillDirectory(skillsDir, ["ordesign"], true)
    : await skillDirectory(base, skillFolders, true);
  for (const { name, path, source, current } of await skillFiles(target)) {
    if (current) continue;
    const staging = join(target, `.${name}.${randomUUID()}`);
    try {
      await writeFile(staging, source, { flag: "wx" });
      await rename(staging, path);
    } finally {
      await rm(staging, { force: true });
    }
  }
  return target;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const args = process.argv.slice(2);
  try {
    if (args.length && (args.length !== 2 || args[0] !== "--skills-dir" || !args[1])) {
      throw Error("Usage: node install.mjs [--skills-dir <directory>]");
    }
    console.log(await installSkill({ skillsDir: args[1] && resolve(args[1]) }));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
