const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send(`
        <h1>Welcome Prachi!</h1>
        <h2>My Node.js Website is Running</h2>
        <p>Deployed on AWS EC2</p>
    `);
});

const PORT = 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});