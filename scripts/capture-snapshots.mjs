/**
 * Captures the pages behind the text links for their hover preview.
 *
 *   npm run snapshots              captures the missing ones only
 *   npm run snapshots -- --all     recaptures every page
 *   npm run snapshots -- react sql recaptures the pages with "react" or "sql" in their snapshot name
 *
 * Needs an installed Chrome or Edge (or its path in CHROME_PATH).
 */
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { createServer } from "vite";

const CONTENT = "/src/component/pages/biography/content";
const OUTPUT = join(import.meta.dirname, "..", CONTENT, "preview/snapshots");
const PAGE = { width: 1280, height: 800 };
const SNAPSHOT_WIDTH = 416; // double of the shown size for high resolution screens
const PARALLEL = 4;

const browserPath = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((path) => path && existsSync(path));

/** Runs in the page: rejects, otherwise removes the cookie banners */
const dismissBanners = () => {
  const reject = /^(reject|decline|deny|refuse|alle ablehnen|ablehnen|only necessary|necessary only|nur notwendige|elutas)/i;
  const button = [...document.querySelectorAll("button, [role=button], input[type=submit]")]
    .find((element) => reject.test((element.innerText || element.value || "").trim()));
  if (button) {
    button.click();
    return;
  }

  const banner = /cookie|consent|onetrust|gdpr|truste|usercentrics|cmp/i;
  for (const element of document.querySelectorAll("body *")) {
    const isOverlay = ["fixed", "sticky", "absolute"].includes(getComputedStyle(element).position);
    if (banner.test(`${ element.id } ${ element.getAttribute("class") } ${ element.tagName }`)
      && (isOverlay || element.shadowRoot)) {
      element.remove();
    }
  }
  document.documentElement.style.overflow = "auto";
  document.body.style.overflow = "auto";
};

const loadLinks = async () => {
  const vite = await createServer({ server: { middlewareMode: true, ws: false }, appType: "custom", logLevel: "error" });
  try {
    const { TextLinkProvider } = await vite.ssrLoadModule(`${ CONTENT }/text-link-provider.tsx`);
    const { toSnapshotName } = await vite.ssrLoadModule(`${ CONTENT }/preview/link-snapshots.ts`);
    return TextLinkProvider.getPageLinks().map((link) => ({ link, name: toSnapshotName(link) }));
  } finally {
    await vite.close();
  }
};

const launchBrowser = async (profile) => {
  const browser = spawn(browserPath, [
    "--headless=new", "--remote-debugging-port=0", `--user-data-dir=${ profile }`,
    "--no-first-run", "--hide-scrollbars", "--mute-audio", "--lang=en-US", "about:blank",
  ], { stdio: "ignore" });

  const portFile = join(profile, "DevToolsActivePort");
  for (let i = 0; i < 100; i++) {
    if (existsSync(portFile)) {
      const [port, path] = readFileSync(portFile, "utf8").split("\n");
      if (path) {
        return { browser, url: `ws://127.0.0.1:${ port }${ path }` };
      }
    }
    await sleep(100);
  }
  browser.kill();
  throw new Error("The browser did not start");
};

const connect = async (url) => {
  const socket = new WebSocket(url);
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = reject;
  });

  let lastId = 0;
  const pending = new Map();
  const listeners = new Set();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (!message.id) {
      listeners.forEach((listener) => listener(message));
      return;
    }

    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    message.error ? reject(new Error(message.error.message)) : resolve(message.result);
  };

  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    pending.set(++lastId, { resolve, reject });
    socket.send(JSON.stringify({ id: lastId, method, params, sessionId }));
  });
  return { send, listeners };
};

const capture = async ({ send, listeners }, { link, name }) => {
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  const page = (method, params) => send(method, params, sessionId);

  let status;
  let onLoad;
  const loaded = new Promise((resolve) => onLoad = resolve);
  const listener = (event) => {
    if (event.sessionId !== sessionId) {
      return;
    }
    if (event.method === "Page.loadEventFired") {
      onLoad();
    }
    if (event.method === "Network.responseReceived" && event.params.type === "Document"
      && event.params.frameId === targetId) {
      status = event.params.response.status;
    }
  };
  listeners.add(listener);

  try {
    await page("Page.enable");
    await page("Network.enable");
    await page("Emulation.setDeviceMetricsOverride", { ...PAGE, deviceScaleFactor: 1, mobile: false });
    const { errorText } = await page("Page.navigate", { url: link });
    if (errorText) {
      throw new Error(errorText);
    }

    await Promise.race([loaded, sleep(20_000)]);
    // some banners appear late or need a second step
    for (let i = 0; i < 3; i++) {
      await sleep(2_000);
      await page("Runtime.evaluate", { expression: `(${ dismissBanners })()` });
    }
    await sleep(1_000);
    if (status >= 400) {
      throw new Error(`HTTP ${ status }`);
    }

    const { data } = await page("Page.captureScreenshot", {
      format: "webp",
      quality: 80,
      clip: { x: 0, y: 0, ...PAGE, scale: SNAPSHOT_WIDTH / PAGE.width },
    });
    writeFileSync(join(OUTPUT, `${ name }.webp`), Buffer.from(data, "base64"));
  } finally {
    listeners.delete(listener);
    await send("Target.closeTarget", { targetId });
  }
};

if (!browserPath) {
  throw new Error("No Chrome or Edge found, set its path in CHROME_PATH");
}

const filters = process.argv.slice(2);
const pages = (await loadLinks()).filter(({ name }) => {
  if (!filters.length) {
    return !existsSync(join(OUTPUT, `${ name }.webp`));
  }
  return filters.includes("--all") || filters.some((filter) => name.includes(filter));
});

const profile = mkdtempSync(join(tmpdir(), "snapshots-"));
const { browser, url } = await launchBrowser(profile);
const failures = [];
try {
  const connection = await connect(url);
  const queue = [...pages];
  await Promise.all(Array.from({ length: PARALLEL }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) {
      try {
        await capture(connection, next);
        console.log(`captured  ${ next.name }`);
      } catch (error) {
        failures.push(next.link);
        console.error(`FAILED    ${ next.name }: ${ error.message }`);
      }
    }
  }));

  const closed = new Promise((resolve) => browser.once("exit", resolve));
  await connection.send("Browser.close");
  await closed;
} finally {
  browser.kill();
  rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
}

console.log(`${ pages.length - failures.length } captured, ${ failures.length } failed`);
process.exit(failures.length ? 1 : 0);
