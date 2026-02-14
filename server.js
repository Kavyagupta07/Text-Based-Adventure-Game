const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const port = 3200;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API to get all stories (chapters)
app.get('/api/stories', (req, res) => {
    const data = fs.readFileSync(path.join(__dirname, 'stories.json'), 'utf8');
    res.json(JSON.parse(data));
});

app.listen(port, () => {
    console.log(`Adventure Game running at http://localhost:3200`);
});
