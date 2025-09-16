const express = require('express');
const path = require('path');
const app = express();
const port = 3002;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/login', (req, res) => res.send('Server 2 handling login'));
app.get('/dashboard', (req, res) => res.send('Server 2 handling dashboard'));
app.post('/logout', (req, res) => res.send('Server 2 handling logout'));

// Root route
app.get('/', (req, res) => res.send('Welcome to Server 2'));

app.listen(port, () => console.log(`Server 2 running on port ${port}`));
