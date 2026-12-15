import { copyFile, mkdir, writeFile } from "node:fs/promises";

await Promise.all([
  mkdir("dist/server", { recursive: true }),
  mkdir("dist/experience", { recursive: true }),
  mkdir("dist/publications", { recursive: true }),
  mkdir("dist/misc", { recursive: true }),
]);

await Promise.all([
  copyFile("dist/index.html", "dist/experience/index.html"),
  copyFile("dist/index.html", "dist/publications/index.html"),
  copyFile("dist/index.html", "dist/misc/index.html"),
  copyFile("dist/index.html", "dist/404.html"),
]);

await writeFile(
  "dist/server/index.js",
  `export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
`,
);

// Cache the company mark with the other logos so visitors need no third-party request.
try {
  const response = await fetch("https://companieslogo.com/img/orig/000783.SZ-3fdf0646.png?t=1750223651", {
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("HTTP " + response.status);
  const logo = Buffer.from(await response.arrayBuffer());
  if (logo.length > 2_000_000 || logo.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
    throw new Error("Unexpected logo format");
  }
  await writeFile("dist/logos/changjiang.png", logo);
  console.log("Cached Changjiang Securities PNG", logo.length, "bytes");
} catch (error) {
  console.warn("Changjiang Securities logo will use its remote fallback:", error.message);
}
