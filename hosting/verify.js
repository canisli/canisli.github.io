import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const site = "https://canis.li/";
const home = await fetch(site);
assert.equal(home.status, 200);
assert.equal(await home.text(), readFileSync("../docs/index.html", "utf8"));

const { directories, courses } = JSON.parse(readFileSync("paths.json"));
for (const path of [...directories.map(dir => dir + "/"), ...courses, "profile.jpg", "wheat-field.webp"]) {
  const response = await fetch(new URL(path, site), { method: "HEAD", redirect: "manual" });
  assert.equal(response.status, 200, path);
  assert.equal(response.headers.get("x-github-request-id"), null, path);
}
const alias = await fetch("https://www.canis.li/bookmarks/?check=1", { redirect: "manual" });
assert.equal(alias.status, 301);
assert.equal(alias.headers.get("location"), site + "bookmarks/?check=1");
console.log("Verified the homepage, directories, course files, images and www redirect.");
