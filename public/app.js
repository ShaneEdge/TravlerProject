const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// This line is the most important—it connects Express to your Travlr files
app.use(express.static(path.join(__dirname, 'public')));

// If a user goes to the main URL, send them the index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
    console.log(`Travlr Getaways shell running at http://localhost:${port}`);
});
