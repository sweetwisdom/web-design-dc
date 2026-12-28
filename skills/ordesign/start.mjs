import { spawnSync } from "node:child_process";
import { realpathSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, isAbsolute, join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";

function runJSON(command, args, cwd) {
  const child = spawnSync(command, args, {
    cwd, encoding: "utf8", windowsHide: true, maxBuffer: 8 * 1024 * 1024,
  });
  if (child.error) throw child.error;
  let reply;
  try {
    reply = JSON.parse(child.stdout);
  } catch {
    throw Error(child.stderr.trim() || child.stdout.trim() || `${command} exited with status ${child.status}`);
  }
  if (child.status !== 0 || !reply.ok) {
    throw Error(reply.error?.message ?? reply.error ?? `${command} exited with status ${child.status}`);
  }
  return reply.result ?? reply;
}

function userData(env) {
  if (env.ORCA_USER_DATA_PATH) return env.ORCA_USER_DATA_PATH;
  if (process.platform === "win32") return join(env.APPDATA || join(homedir(), "AppData", "Roaming"), "orca");
  if (process.platform === "darwin") return join(homedir(), "Library", "Application Support", "orca");
  return join(env.XDG_CONFIG_HOME || join(homedir(), ".config"), "orca");
}

function installedCLI(plugin, env) {
  if (env.ORDESIGN_CLI) return env.ORDESIGN_CLI;
  const { source, pluginKey } = plugin;
  if (plugin.isDev && isAbsolute(source?.reference ?? "")) return join(source.reference, "assets", "dc.mjs");
  if (!/^[a-z0-9-]+\.web-design-dc$/i.test(pluginKey) || !/^[a-f0-9]{64}$/i.test(source?.contentHash ?? "")) {
    throw Error("Orca did not report an installed OrDesign bundle. Reinstall OrDesign or set ORDESIGN_CLI to its assets/dc.mjs.");
  }
  return join(userData(env), "plugins", pluginKey, source.contentHash, "assets", "dc.mjs");
}

function contains(root, target) {
  const subpath = relative(root, target);
  return !isAbsolute(subpath) && subpath !== ".." && !subpath.startsWith(".." + sep);
}

export function start(args, { cwd = process.cwd(), env = process.env, run = runJSON } = {}) {
  const all = args.includes("--all");
  const [slug, ...extra] = args.filter(arg => arg !== "--all");
  if (extra.length || args.length !== Number(all) + Number(slug !== undefined) ||
      (slug !== undefined && !/^[a-z0-9][a-z0-9-]{0,62}$/.test(slug))) {
    throw Error("Usage: node start.mjs [existing-design-slug] [--all]");
  }
  const command = env.ORCA_CLI_COMMAND || (env.ORCA_DEV_REPO_ROOT ? "orca-dev" :
    process.platform === "linux" && !env.ORCA_TERMINAL_HANDLE ? "orca-ide" : "orca");
  const orca = (parts, from = cwd) => run(command, [...parts, "--environment", "local", "--json"], from);
  const current = orca(["worktree", "current"]).worktree;
  if (!current?.id || !isAbsolute(current.path ?? "") || current.hostId !== "local") {
    throw Error("Open a local Orca workspace and run this command from its directory.");
  }
  const workspace = realpathSync(current.path);
  if (!contains(workspace, realpathSync(cwd))) throw Error("The shell directory is outside the Orca workspace.");
  const plugins = orca(["plugin", "list"]).plugins.filter((plugin) =>
    plugin.pluginKey.endsWith(".web-design-dc") && ["running", "idle"].includes(plugin.status) &&
    !plugin.needsReconsent && plugin.customEditors.some((editor) => editor.id === "canvas") &&
    (!env.ORDESIGN_PLUGIN_KEY || plugin.pluginKey === env.ORDESIGN_PLUGIN_KEY));
  if (plugins.length !== 1) throw Error(plugins.length
    ? "Several OrDesign plugins are enabled. Set ORDESIGN_PLUGIN_KEY to the intended plugin key."
    : "Install and enable OrDesign in Orca to open a canvas.");
  const plugin = plugins[0];
  const cli = installedCLI(plugin, env);
  if (!isAbsolute(cli) || !statSync(cli, { throwIfNoEntry: false })?.isFile()) {
    throw Error(`OrDesign CLI missing at ${cli}. Reinstall OrDesign or set ORDESIGN_CLI to its assets/dc.mjs.`);
  }
  let initialized;
  try {
    initialized = run(process.execPath, [cli, "init", "--workspace", workspace,
      ...(slug ? ["--design", slug] : [])], workspace);
  } catch (error) {
    if (error.message === "Unknown command init") {
      throw Error("Update the OrDesign plugin to a build with dc.mjs init and rerun this command.");
    }
    throw error;
  }
  const canvas = realpathSync(initialized.canvas);
  if (!contains(workspace, canvas) || orca(["worktree", "current"], dirname(canvas)).worktree?.id !== current.id) {
    throw Error("The canvas is outside the current Orca workspace.");
  }
  const editor = orca(["plugin", "open", plugin.pluginKey, "--editor", canvas], workspace);
  if (editor.kind !== "editor" || editor.editorId !== "canvas" ||
    editor.pluginKey !== plugin.pluginKey || realpathSync(editor.filePath) !== canvas) {
    throw Error("Orca did not confirm that it opened this canvas in the OrDesign editor.");
  }
  const { designs, ...paths } = initialized;
  return {
    ...paths, workspace, editor: editor.title, designCount: designs.length,
    target: slug ? designs.find(item => item.slug === slug) ?? { slug } : designs.length === 1 ? designs[0] : null,
    ...(all ? { designs } : {}),
  };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    console.log(JSON.stringify(start(process.argv.slice(2)), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
