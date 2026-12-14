import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = fileURLToPath(new URL("..", import.meta.url));
const journalDirectory = path.join(repositoryRoot, "src", "content", "journal");
const publicDirectory = path.join(repositoryRoot, "public");
const maximumRecommendedImageSize = 2 * 1024 * 1024;
const publishMode = process.argv.slice(2).some((argument) =>
  ["--publish", "--published-only"].includes(argument),
);

function relativePath(target) {
  return path.relative(repositoryRoot, target).split(path.sep).join("/");
}

function isInside(parent, target) {
  const relative = path.relative(parent, target);
  return relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative));
}

async function findMarkdownFiles(directory) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }

  const nestedFiles = await Promise.all(
    entries.map(async (entry) => {
      const target = path.join(directory, entry.name);
      if (entry.isDirectory()) return findMarkdownFiles(target);
      return entry.isFile() && entry.name.toLowerCase().endsWith(".md") ? [target] : [];
    }),
  );

  return nestedFiles.flat().sort((left, right) => left.localeCompare(right));
}

function parseScalar(rawValue) {
  const value = rawValue.trim();

  if (value.startsWith("[")) {
    if (!value.endsWith("]")) return { error: "danh sach inline khong hop le" };
    const inner = value.slice(1, -1).trim();
    if (!inner) return { value: [] };

    const items = [];
    let current = "";
    let quote = "";
    let escaped = false;
    for (const character of inner) {
      if (escaped) {
        current += character;
        escaped = false;
        continue;
      }
      if (quote === '"' && character === "\\") {
        current += character;
        escaped = true;
        continue;
      }
      if (character === '"' || character === "'") {
        if (!quote) quote = character;
        else if (quote === character) quote = "";
        current += character;
        continue;
      }
      if (character === "," && !quote) {
        items.push(current.trim());
        current = "";
        continue;
      }
      current += character;
    }
    if (quote) return { error: "danh sach inline co dau nhay chua dong" };
    items.push(current.trim());

    const parsedItems = [];
    for (const item of items) {
      if (!item) return { error: "danh sach inline co phan tu rong" };
      const parsedItem = parseScalar(item);
      if (parsedItem.error) return parsedItem;
      parsedItems.push(parsedItem.value);
    }
    return { value: parsedItems };
  }

  if (value.startsWith('"')) {
    try {
      return { value: JSON.parse(value) };
    } catch {
      return { error: "chuoi trong dau nhay kep khong hop le" };
    }
  }

  if (value.startsWith("'")) {
    if (!value.endsWith("'") || value.length < 2) {
      return { error: "chuoi trong dau nhay don khong hop le" };
    }
    return { value: value.slice(1, -1).replace(/''/g, "'") };
  }

  if (/^(true|false)$/i.test(value)) return { value: value.toLowerCase() === "true" };
  if (/^(null|~)$/i.test(value)) return { value: null };
  return { value };
}

function parseFrontmatter(source) {
  const normalized = source.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const lines = normalized.split("\n");
  const errors = [];

  if (lines[0].trim() !== "---") {
    return { data: {}, body: normalized, errors: ["thieu khoi frontmatter mo dau bang ---"] };
  }

  const closingLine = lines.findIndex((line, index) => index > 0 && line.trim() === "---");
  if (closingLine === -1) {
    return { data: {}, body: "", errors: ["thieu dong --- ket thuc frontmatter"] };
  }

  const data = {};
  const frontmatterLines = lines.slice(1, closingLine);

  for (let index = 0; index < frontmatterLines.length; index += 1) {
    const line = frontmatterLines[index];
    if (!line.trim() || line.trimStart().startsWith("#")) continue;

    const match = line.match(/^([A-Za-z][A-Za-z0-9_-]*):(?:\s*(.*))?$/);
    if (!match) {
      errors.push(`frontmatter dong ${index + 2} khong hop le`);
      continue;
    }

    const [, key, rawValue = ""] = match;
    if (Object.hasOwn(data, key)) {
      errors.push(`frontmatter lap lai truong "${key}"`);
      continue;
    }

    if (!rawValue.trim()) {
      const values = [];
      let nextIndex = index + 1;
      while (nextIndex < frontmatterLines.length) {
        const itemMatch = frontmatterLines[nextIndex].match(/^\s+-\s+(.+)$/);
        if (!itemMatch) break;
        const parsedItem = parseScalar(itemMatch[1]);
        if (parsedItem.error) {
          errors.push(`truong "${key}" dong ${nextIndex + 2}: ${parsedItem.error}`);
        } else {
          values.push(parsedItem.value);
        }
        nextIndex += 1;
      }

      if (nextIndex > index + 1) {
        data[key] = values;
        index = nextIndex - 1;
        continue;
      }
    }

    if (["|", ">", "|-", ">-", "|+", ">+"].includes(rawValue.trim())) {
      const folded = rawValue.trim().startsWith(">");
      const valueLines = [];
      while (index + 1 < frontmatterLines.length) {
        const nextLine = frontmatterLines[index + 1];
        if (nextLine && !/^\s+/.test(nextLine)) break;
        index += 1;
        valueLines.push(nextLine.replace(/^\s{1,2}/, ""));
      }
      data[key] = folded ? valueLines.join(" ").trim() : valueLines.join("\n").trim();
      continue;
    }

    const parsed = parseScalar(rawValue);
    if (parsed.error) errors.push(`truong "${key}": ${parsed.error}`);
    else data[key] = parsed.value;
  }

  return { data, body: lines.slice(closingLine + 1).join("\n"), errors };
}

function imageDestination(rawDestination) {
  const value = rawDestination.trim();
  if (value.startsWith("<") && value.endsWith(">")) return value.slice(1, -1).trim();

  const withOptionalTitle = value.match(
    /^(\S+?)(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*$/,
  );
  return withOptionalTitle ? withOptionalTitle[1] : value;
}

function collectMarkdownImages(body) {
  // Fenced code can contain documentation examples that are not actual article images.
  const searchableBody = body.replace(/^\s*(```|~~~)[\s\S]*?^\s*\1.*$/gm, "");
  const images = [];
  const definitions = new Map();

  for (const match of searchableBody.matchAll(
    /^\s{0,3}\[([^\]]+)\]:\s*(<[^>\n]+>|\S+)(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*$/gm,
  )) {
    definitions.set(match[1].trim().toLowerCase(), imageDestination(match[2]));
  }

  for (const match of searchableBody.matchAll(/!\[[^\]]*\]\(\s*(<[^>\n]+>|[^)\n]+)\)/g)) {
    images.push(imageDestination(match[1]));
  }

  for (const match of searchableBody.matchAll(/!\[([^\]]*)\]\[([^\]]*)\]/g)) {
    const key = (match[2] || match[1]).trim().toLowerCase();
    if (definitions.has(key)) images.push(definitions.get(key));
  }

  return [...new Set(images.filter(Boolean))];
}

function stripUrlSuffix(reference) {
  return reference.split(/[?#]/, 1)[0];
}

function validCalendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function resolveLocalImage(reference, markdownPath) {
  const trimmed = reference.trim();
  if (
    !trimmed ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("//") ||
    /^[A-Za-z][A-Za-z\d+.-]*:/.test(trimmed)
  ) {
    return null;
  }

  let decoded;
  try {
    decoded = decodeURIComponent(stripUrlSuffix(trimmed)).replaceAll("\\", "/");
  } catch {
    return { error: `duong dan anh khong the giai ma: ${reference}` };
  }

  let target;
  let allowedRoot;
  if (decoded.startsWith("./journal/")) {
    target = path.resolve(publicDirectory, decoded.slice(2));
    allowedRoot = path.join(publicDirectory, "journal");
  } else if (decoded.startsWith("/")) {
    target = path.resolve(publicDirectory, decoded.replace(/^\/+/, ""));
    allowedRoot = publicDirectory;
  } else if (decoded.startsWith("journal/")) {
    target = path.resolve(publicDirectory, decoded);
    allowedRoot = path.join(publicDirectory, "journal");
  } else {
    target = path.resolve(path.dirname(markdownPath), decoded);
    allowedRoot = repositoryRoot;
  }

  if (!isInside(allowedRoot, target)) {
    return { error: `duong dan anh vuot ra ngoai du an: ${reference}` };
  }

  return { target };
}

async function inspectImage(target, displayReference, report, warnedImages) {
  let details;
  try {
    details = await stat(target);
  } catch (error) {
    if (error.code === "ENOENT") {
      report.errors.push(`khong tim thay anh "${displayReference}" (${relativePath(target)})`);
      return;
    }
    report.errors.push(`khong doc duoc anh "${displayReference}": ${error.message}`);
    return;
  }

  if (!details.isFile()) {
    report.errors.push(`anh "${displayReference}" khong tro toi mot tep`);
    return;
  }

  if (details.size > maximumRecommendedImageSize && !warnedImages.has(target)) {
    warnedImages.add(target);
    report.warnings.push(
      `anh "${displayReference}" nang ${(details.size / 1024 / 1024).toFixed(2)} MB (> 2 MB)`,
    );
  }
}

const markdownFiles = await findMarkdownFiles(journalDirectory);
const reports = [];
const slugOwners = new Map();

for (const markdownPath of markdownFiles) {
  const source = await readFile(markdownPath, "utf8");
  const parsed = parseFrontmatter(source);
  const report = {
    path: markdownPath,
    data: parsed.data,
    body: parsed.body,
    errors: [...parsed.errors],
    warnings: [],
  };

  for (const field of ["title", "slug", "publishedAt", "excerpt"]) {
    const value = report.data[field];
    if (typeof value !== "string" || !value.trim()) {
      report.errors.push(`frontmatter bat buoc truong "${field}" va gia tri khong duoc rong`);
    }
  }

  if (
    typeof report.data.publishedAt === "string" &&
    report.data.publishedAt.trim() &&
    !validCalendarDate(report.data.publishedAt.trim())
  ) {
    report.errors.push('truong "publishedAt" phai la ngay hop le theo dinh dang YYYY-MM-DD');
  }

  if (
    Object.hasOwn(report.data, "tags") &&
    (!Array.isArray(report.data.tags) ||
      report.data.tags.some((tag) => typeof tag !== "string" || !tag.trim()))
  ) {
    report.errors.push('truong "tags" neu co phai la danh sach cac chuoi khong rong');
  }

  if (!Object.hasOwn(report.data, "draft")) {
    report.errors.push('frontmatter bat buoc truong "draft" de tranh xuat ban ngoai y muon');
  } else if (typeof report.data.draft !== "boolean") {
    report.errors.push('truong "draft" phai la true hoac false');
  }

  if (typeof report.data.slug === "string" && report.data.slug.trim()) {
    const slug = report.data.slug.trim();
    const filename = path.basename(markdownPath, path.extname(markdownPath));
    if (slug !== filename) {
      report.errors.push(`slug "${slug}" phai trung voi ten tep "${filename}"`);
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      report.errors.push(`slug "${slug}" khong an toan; chi dung a-z, 0-9 va dau gach ngang`);
    }

    const normalizedSlug = slug.toLowerCase();
    const owners = slugOwners.get(normalizedSlug) ?? [];
    owners.push(report);
    slugOwners.set(normalizedSlug, owners);
  }

  reports.push(report);
}

for (const [slug, owners] of slugOwners) {
  if (owners.length < 2) continue;
  const ownerNames = owners.map((owner) => relativePath(owner.path)).join(", ");
  for (const owner of owners) {
    owner.errors.push(`slug "${slug}" bi trung trong: ${ownerNames}`);
  }
}

for (const report of reports) {
  const warnedImages = new Set();
  const cover = report.data.cover;
  const articleSlug = typeof report.data.slug === "string" ? report.data.slug.trim() : "";
  const articleAssetPrefix = articleSlug ? `./journal/${articleSlug}/` : "";
  const articleAssetDirectory = articleSlug
    ? path.join(publicDirectory, "journal", articleSlug)
    : null;

  if (Object.hasOwn(report.data, "cover")) {
    if (typeof cover !== "string" || !cover.trim()) {
      report.errors.push('truong "cover" neu co phai la mot duong dan khong rong');
    } else if (!articleAssetPrefix || !stripUrlSuffix(cover).startsWith(articleAssetPrefix)) {
      report.errors.push(
        `cover phai nam trong thu muc anh cua bai: "./journal/${articleSlug || "<slug>"}/"`,
      );
    } else {
      const resolvedCover = resolveLocalImage(cover, report.path);
      if (resolvedCover?.error) report.errors.push(resolvedCover.error);
      else if (
        resolvedCover &&
        articleAssetDirectory &&
        !isInside(articleAssetDirectory, resolvedCover.target)
      ) {
        report.errors.push(`cover vuot ra ngoai thu muc anh cua bai: "${cover}"`);
      } else if (resolvedCover) {
        await inspectImage(resolvedCover.target, cover, report, warnedImages);
      }
    }
  }

  for (const imageReference of collectMarkdownImages(report.body)) {
    const resolvedImage = resolveLocalImage(imageReference, report.path);
    if (resolvedImage?.error) report.errors.push(resolvedImage.error);
    else if (resolvedImage) {
      if (!articleAssetPrefix || !stripUrlSuffix(imageReference).startsWith(articleAssetPrefix)) {
        report.errors.push(
          `anh local "${imageReference}" phai nam trong "./journal/${articleSlug || "<slug>"}/"`,
        );
      } else if (
        articleAssetDirectory &&
        !isInside(articleAssetDirectory, resolvedImage.target)
      ) {
        report.errors.push(`anh local vuot ra ngoai thu muc anh cua bai: "${imageReference}"`);
      } else {
        await inspectImage(resolvedImage.target, imageReference, report, warnedImages);
      }
    }
  }
}

let errorCount = 0;
let warningCount = 0;
for (const report of reports) {
  if (report.errors.length === 0 && report.warnings.length === 0) continue;
  console.log(`\n${relativePath(report.path)}`);
  for (const error of report.errors) {
    errorCount += 1;
    console.error(`  ERROR: ${error}`);
  }
  for (const warning of report.warnings) {
    warningCount += 1;
    console.warn(`  WARN: ${warning}`);
  }
}

const drafts = reports.filter((report) => report.data.draft === true);
const published = reports.filter((report) => report.data.draft !== true);

console.log(`\nDa kiem tra ${reports.length} bai Journal: ${errorCount} loi, ${warningCount} canh bao.`);
if (publishMode) {
  console.log(
    `Che do publish: ${published.length} bai duoc chon; bo qua ${drafts.length} ban nhap (ban nhap van da duoc validate).`,
  );
}

if (errorCount > 0) process.exitCode = 1;
