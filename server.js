const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/yes', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'success.html'));
});

app.post('/response', (req, res) => {
    const response = req.body.response;
    console.log(`User responded: ${response}`);

    // Optional: Log to a file
    const logEntry = `${new Date().toISOString()}: ${response}\n`;
    fs.appendFile('responses.log', logEntry, (err) => {
        if (err) console.error('Error logging response:', err);
    });

    res.json({ status: 'success' });
});

// Export the app for Vercel
module.exports = app;

// Only listen if the file is run directly (not imported as a module)
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}
