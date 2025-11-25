const express = require('express');

const port = 3000;

// Define express server
const app = express();

app.get('/time', async (req, res) => {
    const time = new Date()
    return res.status(200).send(time);
});

app.get('/health-check', async (req, res) => {
    return res.status(200).send('Ok');
});

// listen to requests
app.listen(port, () => console.info(`app started on port ${port}`));
