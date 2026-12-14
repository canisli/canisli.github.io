import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const files = execFileSync("git", ["-C", "../docs", "ls-files", "-z"], { encoding: "utf8" })
  .split("\0").filter(file => file && file !== "CNAME");
const courses = [];
const directories = [];
rmSync("public", { recursive: true, force: true });
for (const file of files) {
  const source = "../docs/" + file;
  if (file.endsWith("/index.html")) directories.push("/" + dirname(file));
  if (statSync(source).size > 25 * 1024 * 1024) {
    if (!file.endsWith(".html")) throw new Error("Oversized non-HTML asset: " + file);
    courses.push(file);
    continue;
  }
  mkdirSync(dirname("public/" + file), { recursive: true });
  copyFileSync(source, "public/" + file);
}
writeFileSync("paths.json", JSON.stringify({ directories, courses }));

if (process.argv.includes("--upload")) {
  const bucket = ["--bucket-name", "canis-li-site"];
  const objects = JSON.parse(execFileSync("cf", ["r2", "objects", "list", ...bucket]));
  for (const key of courses) {
    const file = "../docs/" + key;
    const md5 = createHash("md5").update(readFileSync(file)).digest("hex");
    if (objects.some(obj => obj.key === key && obj.etag === md5)) continue;
    execFileSync("cf", ["r2", "objects", "put", key, ...bucket, "--file", file,
      "--content-type", "text/html; charset=utf-8"], { stdio: "inherit" });
  }
}
