const express = require('express');
const { createProxyServer } = require('http-proxy');

const app = express();
const proxy = createProxyServer({});

const servers = ['http://localhost:3001', 'http://localhost:3002', 'http://localhost:3003'];
let currentServer = 0;

app.use(express.json());

// Proxy any request to backend servers (round-robin)
app.use((req, res) => {
  const target = servers[currentServer];
  console.log(`Proxying ${req.method} ${req.url} -> ${target}`);
  currentServer = (currentServer + 1) % servers.length;

  proxy.web(req, res, { target }, (err) => {
    console.error('Proxy error:', err);
    res.status(500).send('Proxy error');
  });
});

app.listen(3000, () => {
  console.log('Load Balancer running on port 3000');
});
