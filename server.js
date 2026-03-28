const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.static(path.join(__dirname)));
app.use(express.json());

// Serve index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🏥 Quickcare Server running at http://localhost:${PORT}`);
    console.log(`\nDefault Admin Login:`);
    console.log(`  Username: admin`);
    console.log(`  Password: admin`);
});
