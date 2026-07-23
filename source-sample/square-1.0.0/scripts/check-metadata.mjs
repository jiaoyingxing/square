import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function readJson(relativePath) {
  const filePath = path.join(rootDir, relativePath);
  const raw = await readFile(filePath, "utf8");
  return JSON.parse(raw);
}

const pkg = await readJson("package.json");
const packageLock = await readJson("package-lock.json");
const versions = await readJson("versions.json");

const issues = [];

if (packageLock.version !== pkg.version) {
  issues.push(
    `Version mismatch: package-lock.json=${packageLock.version}, package.json=${pkg.version}`
  );
}

if (packageLock.packages?.[""]?.version !== pkg.version) {
  issues.push(
    "Version mismatch: package-lock.json root package=" +
      `${packageLock.packages?.[""]?.version}, package.json=${pkg.version}`
  );
}

if (typeof versions[pkg.version] !== "string" || !versions[pkg.version].trim()) {
  issues.push(`versions.json is missing minAppVersion for ${pkg.version}`);
}

if (issues.length) {
  console.error("Square source sample metadata check failed:");
  for (const issue of issues) {
    console.error(`- ${issue}`);
  }
  process.exit(1);
}

console.log("Square source sample metadata check passed.");
console.log(`- package: ${pkg.name}`);
console.log(`- version: ${pkg.version}`);
console.log(`- minAppVersion: ${versions[pkg.version]}`);
