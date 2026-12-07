export default async function handler(req, res) {
  const host = "wild-truth-ea5c.taichan-roblox.workers.dev";
  const targetUrl = new URL(req.url, "https://" + host);
  targetUrl.searchParams.delete("path");

  const headers = { ...req.headers };
  delete headers.host;

  const response = await fetch(targetUrl.toString(), {
    method: req.method,
    headers: headers,
    body: req.method !== "GET" && req.method !== "HEAD" ? req : undefined,
    duplex: "half"
  });

  res.status(response.status);
  response.headers.forEach((value, key) => {
    if (key.toLowerCase() !== "content-encoding" && key.toLowerCase() !== "transfer-encoding") {
      res.setHeader(key, value);
    }
  });

  const buffer = Buffer.from(await response.arrayBuffer());
  res.send(buffer);
}

