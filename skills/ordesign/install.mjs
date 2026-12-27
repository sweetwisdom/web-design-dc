import { lstat, mkdir, readFile, realpath, rename, rm, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { randomUUID } from "node:crypto";

async function directory(path) {
  await mkdir(path).catch((error) => {
    if (error.code !== "EEXIST") throw error;
  });
  if (!(await lstat(path)).isDirectory()) throw Error(`Skill 安装目录必须是真实目录，且不能是链接。路径为 ${path}`);
}

export async function installSkill({ base = homedir(), skillsDir } = {}) {
  if (skillsDir) {
    await mkdir(skillsDir, { recursive: true });
    skillsDir = await realpath(skillsDir);
  } else {
    const agents = join(await realpath(base), ".agents");
    await directory(agents);
    skillsDir = join(agents, "skills");
    await directory(skillsDir);
  }
  const target = join(skillsDir, "ordesign");
  await directory(target);
  const files = await Promise.all(["start.mjs", "SKILL.md"].map(async (name) => {
    const path = join(target, name);
    const existing = await lstat(path).catch((error) => {
      if (error.code !== "ENOENT") throw error;
    });
    if (existing && !existing.isFile()) throw Error(`Skill 安装文件已被占用。路径为 ${path}`);
    const previous = existing ? await readFile(path) : undefined;
    const source = await readFile(new URL(name, import.meta.url));
    return { name, path, source, previous };
  }));
  for (const { name, path, source, previous } of files) {
    if (previous?.equals(source)) continue;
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
