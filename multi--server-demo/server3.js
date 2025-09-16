const express = require('express');
const path = require('path');
const app = express();
const port = 3003;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/login', (req, res) => res.send('Server 3 handling login'));
app.get('/dashboard', (req, res) => res.send('Server 3 handling dashboard'));
app.post('/logout', (req, res) => res.send('Server 3 handling logout'));

// Root route
app.get('/', (req, res) => res.send('Welcome to Server 3'));

app.listen(port, () => console.log(`Server 3 running on port ${port}`));
