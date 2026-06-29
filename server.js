const http = require('http');
const PORT = process.env.PORT || 3000;
const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Welcome Home</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', sans-serif; background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%); min-height: 100vh; display: flex; align-items: center; justify-content: center; color: white; }
    .card { text-align: center; padding: 60px 80px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; }
    .emoji { font-size: 64px; margin-bottom: 20px; }
    h1 { font-size: 48px; font-weight: 700; margin-bottom: 12px; }
    p { font-size: 18px; color: rgba(255,255,255,0.6); }
  </style>
</head>
<body>
  <div class="card">
    <div class="emoji">🏠</div>
    <h1>Welcome Home</h1>
    <p>Running on Kubernetes!</p>
  </div>
</body>
</html>`;
const server = http.createServer((req, res) => {
  if (req.url === '/health') { res.writeHead(200); res.end('ok'); return; }
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(html);
});
server.listen(PORT, () => console.log(`Running on port ${PORT}`));
