const express = require("express");

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
    res.send("<h1>🚀 DevOps GCP Project Successfully Deployed!</h1><p>Welcome to Kamala Teck IT Solutions.</p>");
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "Healthy",
        message: "Application is running successfully"
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});