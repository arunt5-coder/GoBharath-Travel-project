const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(express.static(__dirname));

// 1. Home Page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 2. DYNAMIC STATE ROUTE
app.get('/state/:stateName', (req, res) => {
    const stateId = req.params.stateName.toLowerCase();
    
    // Read your JSON file
    fs.readFile('statesdata.json', 'utf8', (err, data) => {
        if (err) return res.status(500).send("Error loading data");

        const allStates = JSON.parse(data);
        const stateData = allStates[stateId];

        if (!stateData) {
            return res.status(404).send("<h1>State not found!</h1><a href='/'>Go Back</a>");
        }

        // Send a simple HTML response with the state info
        res.send(`
            <html>
            <head>
                <style>
                    body { font-family: sans-serif; padding: 50px; line-height: 1.6; }
                    .container { max-width: 800px; margin: auto; }
                    img { width: 100%; border-radius: 10px; }
                    .back-btn { display: inline-block; margin-top: 20px; padding: 10px; background: #e67e22; color: white; text-decoration: none; border-radius: 5px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <h1>${stateData.name}</h1>
                    <img src="${stateData.image}" alt="${stateData.name}">
                    <p>${stateData.description}</p>
                    <h3>Top Places to Visit:</h3>
                    <ul>
                        ${stateData.places.map(place => `<li>${place}</li>`).join('')}
                    </ul>
                    <a href="/" class="back-btn">← Back to Home</a>
                </div>
            </body>
            </html>
        `);
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});