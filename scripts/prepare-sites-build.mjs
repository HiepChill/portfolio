import { access, copyFile, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");
const serverDir = join(dist, "server");
const hostingSource = join(root, ".openai", "hosting.json");
const hostingOutput = join(dist, ".openai", "hosting.json");

const worker = `const worker = {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);

    if (
      response.status !== 404 ||
      request.method !== "GET" ||
      !request.headers.get("accept")?.includes("text/html")
    ) {
      return response;
    }

    const indexRequest = new Request(new URL("/index.html", request.url), request);
    const indexResponse = await env.ASSETS.fetch(indexRequest);

    if (indexResponse.status === 404) {
      return response;
    }

    return new Response(indexResponse.body, {
      status: 200,
      headers: indexResponse.headers,
    });
  },
};

export default worker;
`;

await mkdir(serverDir, { recursive: true });
await writeFile(join(serverDir, "index.js"), worker, "utf8");

try {
  await access(hostingSource);
  await mkdir(join(dist, ".openai"), { recursive: true });
  await copyFile(hostingSource, hostingOutput);
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
}
