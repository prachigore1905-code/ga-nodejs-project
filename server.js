const express = require("express");

const app = express();

app.get("/", (req, res) => { res.send(
<html>
<head>
<title>Prachi Website</title>
</head>
<body style="text-align:center; font-family:Arial; background:#e3f2fd; padding:100px;">
<h1>Welcome Prachi!</h1>
<h2>My First Node.js Website</h2>
<p>Successfully deployed on AWS EC2.</p>
</body>
</html>
); });

app.listen(3000, "0.0.0.0", () => { console.log("Website running on port 3000"); });
