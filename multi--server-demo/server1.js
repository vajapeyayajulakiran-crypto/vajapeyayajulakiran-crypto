const express = require('express');
const path = require('path');
const app = express();
const port = 3001;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API endpoints
app.post('/login', (req, res) => res.send('Server 1 handling login'));
app.get('/dashboard', (req, res) => res.send('Server 1 handling dashboard'));
app.post('/logout', (req, res) => res.send('Server 1 handling logout'));

// Root route
app.get('/', (req, res) => res.send('Welcome to Server 1'));

app.listen(port, () => console.log(`Server 1 running on port ${port}`));
