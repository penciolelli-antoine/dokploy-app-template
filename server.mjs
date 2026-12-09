import http from "node:http";

const PORT = Number(process.env.PORT || 3000);
const HOST = "0.0.0.0";

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", timestamp: new Date().toISOString() }));
    return;
  }

  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Dokploy App</title></head>
<body style="font-family:system-ui,sans-serif;max-width:600px;margin:4rem auto;padding:0 1rem;">
  <h1>Application déployée sur Dokploy</h1>
  <p>Routée en HTTPS via Nginx Proxy Manager &amp; Traefik.</p>
  <p><a href="/health">/health</a></p>
</body>
</html>`);
});

server.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
