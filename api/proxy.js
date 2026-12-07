export const config = {
  runtime: 'edge',
};

export default async function handler(req) {
  const host = "wild-truth-ea5c.taichan-roblox.workers.dev";
  const targetUrl = new URL(req.url);
  targetUrl.protocol = "https:";
  targetUrl.hostname = host;
  targetUrl.port = "";
  targetUrl.searchParams.delete("path");

  const headers = new Headers(req.headers);
  headers.delete("host");

  const response = await fetch(targetUrl.toString(), {
    method: req.method,
    headers: headers,
    body: req.method !== "GET" && req.method !== "HEAD" ? req.body : undefined,
    redirect: "manual",
  });

  const responseHeaders = new Headers(response.headers);
  responseHeaders.delete("content-encoding");
  responseHeaders.delete("transfer-encoding");

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: responseHeaders,
  });
}
