const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.post("/register", (req, res) => {

    const { name, email, phone, event } = req.body;

    console.log("\n===== New Registration =====");
    console.log("Name :", name);
    console.log("Email:", email);
    console.log("Phone:", phone);
    console.log("Event:", event);

    res.json({
        message: "Registration Successful!"
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});