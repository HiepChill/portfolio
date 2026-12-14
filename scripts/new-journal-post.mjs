import { access, mkdir, rm, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = fileURLToPath(new URL("..", import.meta.url));
const contentDirectory = path.join(repositoryRoot, "src", "content", "journal");
const publicJournalDirectory = path.join(repositoryRoot, "public", "journal");

function showUsage() {
  console.log('Cach dung: pnpm journal:new "Tieu de bai viet"');
}

function slugify(value) {
  const slug = value
    .replace(/[đĐ]/g, (character) => (character === "đ" ? "d" : "D"))
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");

  if (!slug) return "";

  // These names cannot be used as filenames on Windows, even with an extension.
  if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i.test(slug)) {
    return `post-${slug}`;
  }

  return slug;
}

async function exists(target) {
  try {
    await access(target);
    return true;
  } catch {
    return false;
  }
}

const rawArguments = process.argv.slice(2);
if (rawArguments.includes("--help") || rawArguments.includes("-h")) {
  showUsage();
  process.exit(0);
}

const title = rawArguments
  .filter((argument) => argument !== "--")
  .join(" ")
  .replace(/\s+/g, " ")
  .trim();

if (!title) {
  showUsage();
  console.error("Loi: Hay nhap tieu de bai viet.");
  process.exit(1);
}

const slug = slugify(title);
if (!slug) {
  console.error("Loi: Tieu de can co it nhat mot chu cai hoac chu so de tao slug.");
  process.exit(1);
}

const postPath = path.join(contentDirectory, `${slug}.md`);
const assetDirectory = path.join(publicJournalDirectory, slug);
const keepPath = path.join(assetDirectory, ".gitkeep");

const conflicts = [];
if (await exists(postPath)) conflicts.push(path.relative(repositoryRoot, postPath));
if (await exists(assetDirectory)) conflicts.push(path.relative(repositoryRoot, assetDirectory));

if (conflicts.length > 0) {
  console.error("Loi: Khong tao bai de tranh ghi de du lieu da co:");
  for (const conflict of conflicts) console.error(`  - ${conflict}`);
  process.exit(1);
}

const now = new Date();
const publishedAt = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, "0"),
  String(now.getDate()).padStart(2, "0"),
].join("-");

const post = `---
title: ${JSON.stringify(title)}
slug: ${JSON.stringify(slug)}
publishedAt: ${JSON.stringify(publishedAt)}
excerpt: "TODO: Viet mo ta ngan cho bai viet."
tags:
  - "journal"
draft: true
---

Bat dau viet tai day.
`;

let createdAssetDirectory = false;
let createdPost = false;

try {
  await mkdir(contentDirectory, { recursive: true });
  await mkdir(publicJournalDirectory, { recursive: true });
  await mkdir(assetDirectory);
  createdAssetDirectory = true;
  await writeFile(keepPath, "", { encoding: "utf8", flag: "wx" });
  await writeFile(postPath, post, { encoding: "utf8", flag: "wx" });
  createdPost = true;
} catch (error) {
  // Only roll back paths created by this invocation. Existing content is never removed.
  if (createdPost) await unlink(postPath).catch(() => {});
  if (createdAssetDirectory) await rm(assetDirectory, { recursive: true, force: true }).catch(() => {});
  console.error(`Loi: Khong the tao bai viet: ${error.message}`);
  process.exit(1);
}

console.log(`Da tao bai nhap: ${path.relative(repositoryRoot, postPath)}`);
console.log(`Thu muc anh: ${path.relative(repositoryRoot, assetDirectory)}`);
console.log("Hoan thien excerpt, them anh neu can, sau do doi draft thanh false de xuat ban.");
