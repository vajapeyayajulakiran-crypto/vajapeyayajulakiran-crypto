// slb.js
const express = require('express');
const { createProxyServer } = require('http-proxy');
const path = require('path');

const proxy = createProxyServer({});
const servers = ['http://localhost:3001', 'http://localhost:3002'];
let currentServer = 0;

// -------- Server 1 --------
const app1 = express();
app1.use(express.static(path.join(__dirname, 'public')));
app1.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app1.listen(3001, () => console.log('✅ Server 1 running on port 3001'));

// -------- Server 2 --------
const app2 = express();
app2.use(express.static(path.join(__dirname, 'public')));
app2.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app2.listen(3002, () => console.log('✅ Server 2 running on port 3002'));

// -------- Load Balancer --------
const lb = express();
lb.use((req, res) => {
  const target = servers[currentServer];
  console.log(`Proxying ${req.method} ${req.url} -> ${target}`);
  currentServer = (currentServer + 1) % servers.length;

  proxy.web(req, res, { target }, (err) => {
    console.error('Proxy error:', err);
    res.status(500).send('Proxy error');
  });
});
lb.listen(3000, () => console.log('✅ Load Balancer running on port 3000'));