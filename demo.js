// server.js

const express = require('express');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const multer = require('multer');
const fs = require('fs');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');
const WebSocket = require('ws');
const path = require('path');

const app = express();
const PORT = 3000;
const SECRET = 'your-secret-key';

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const upload = multer({ dest: 'uploads/' });

// In-memory store
const products = Array.from({ length: 100 }).map((_, i) => ({ id: i + 1, name: `Product ${i + 1}`, price: Math.random() * 100 }));
const carts = {};

// Serve basic HTML frontend
app.get('/', (req, res) => {
  res.send(`<h1>Welcome</h1>
    <a href="/login-page">Login</a> | <a href="/upload-page">Upload File</a>`);
});

app.get('/login-page', (req, res) => {
  res.send(`<form method="post" action="/login">
    <input type="text" name="username" placeholder="Username" />
    <input type="password" name="password" placeholder="Password" />
    <button type="submit">Login</button>
  </form>`);
});

app.get('/upload-page', (req, res) => {
  res.send(`<form ref='uploadForm' action='/upload' method='post' encType="multipart/form-data">
      <input type="file" name="sampleFile" />
      <input type='submit' value='Upload!' />
    </form>`);
});

function authenticateToken(req, res, next) {
  const header = req.headers['authorization'];
  const token = header && header.split(' ')[1];
  if (!token) return res.sendStatus(401);
  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username && password) {
    const token = jwt.sign({ username }, SECRET, { expiresIn: '1h' });
    res.json({ token });
  } else {
    res.status(400).send('Missing credentials');
  }
});

app.post('/logout', (req, res) => {
  res.send('Logged out (just discard token on client).');
});

app.get('/dashboard', authenticateToken, (req, res) => {
  res.send(`Hello ${req.user.username}, this is your dashboard.`);
});

app.get('/products', (req, res) => {
  const size = req.query.size;
  let data = products;
  if (size === 'small') data = products.slice(0, 10);
  else if (size === 'medium') data = products.slice(0, 50);
  res.json(data);
});

app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (product) res.json(product);
  else res.sendStatus(404);
});

app.post('/order', authenticateToken, async (req, res) => {
  await new Promise(r => setTimeout(r, 500)); // simulate delay
  res.send('Order placed successfully');
});

app.get('/profile', authenticateToken, (req, res) => {
  res.json({ username: req.user.username, email: `${req.user.username}@test.com` });
});

app.post('/cart/add', authenticateToken, (req, res) => {
  const user = req.user.username;
  if (!carts[user]) carts[user] = [];
  carts[user].push(req.body.productId);
  res.send('Product added to cart');
});

app.post('/cart/remove', authenticateToken, (req, res) => {
  const user = req.user.username;
  if (carts[user]) {
    carts[user] = carts[user].filter(id => id !== req.body.productId);
  }
  res.send('Product removed from cart');
});

app.get('/cart', authenticateToken, (req, res) => {
  const user = req.user.username;
  res.json(carts[user] || []);
});

app.post('/upload', upload.single('sampleFile'), (req, res) => {
  res.send('File uploaded successfully.');
});

app.get('/download-report', (req, res) => {
  const file = path.join(__dirname, 'server.js');
  res.download(file, 'report.js');
});

app.get('/simulate-delay', async (req, res) => {
  await new Promise(r => setTimeout(r, 2000));
  res.send('Response after delay');
});

app.get('/simulate-error', (req, res) => {
  if (Math.random() < 0.3) return res.status(500).send('Random failure');
  res.send('Success');
});

app.get('/admin/stats', (req, res) => {
  res.json({ uptime: process.uptime(), memory: process.memoryUsage() });
});

app.get('/health', (req, res) => {
  res.send('OK');
});

app.get('/stream-large', (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  for (let i = 0; i < 1e5; i++) {
    res.write(`Line ${i}\n`);
  }
  res.end('Done');
});

app.get('/polling', async (req, res) => {
  await new Promise(r => setTimeout(r, 3000));
  res.send('Polling response after wait');
});

// GraphQL
const schema = buildSchema(`
  type Query {
    hello: String
  }
`);

const root = {
  hello: () => 'Hello from GraphQL!',
};

app.use('/graphql', graphqlHTTP({ schema, rootValue: root, graphiql: true }));

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// WebSocket
const wss = new WebSocket.Server({ server });
wss.on('connection', ws => {
  console.log('Client connected to WS');
  const interval = setInterval(() => {
    ws.send(JSON.stringify({ msg: 'Hello from server WS', time: new Date() }));
  }, 2000);

  ws.on('close', () => {
    clearInterval(interval);
    console.log('Client disconnected from WS');
  });
});
