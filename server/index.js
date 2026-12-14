const worker = {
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
