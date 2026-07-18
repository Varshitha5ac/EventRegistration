const express = require("express");
const mysql = require("mysql2");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "24wh1a05ac",
    password: "Honey1312@",
    database: "event_registration"
});
db.connect((err) => {
    if (err) {
        console.error("Database Connection Failed!");
        console.error(err);
        return;
    }

    console.log("MySQL Connected Successfully!");
});

// Serve HTML Page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Register User
app.post("/register", (req, res) => {

    const { name, email, phone, event } = req.body;

// Name validation
if (!name || name.trim().length < 3) {
    return res.status(400).json({
        message: "Name must contain at least 3 characters"
    });
}

// Email validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailRegex.test(email)) {
    return res.status(400).json({
        message: "Enter a valid email address"
    });
}

// Gmail only validation
if (!email.endsWith("@gmail.com")) {
    return res.status(400).json({
        message: "Only Gmail addresses are allowed"
    });
}

// Phone validation
const phoneRegex = /^[0-9]{10}$/;

if (!phoneRegex.test(phone)) {
    return res.status(400).json({
        message: "Phone number must contain exactly 10 digits"
    });
}

// Event validation
if (!event) {
    return res.status(400).json({
        message: "Please select an event"
    });
}
});

// View All Registrations
app.get("/registrations", (req, res) => {

    const sql = "SELECT * FROM registrations ORDER BY created_at DESC";

    db.query(sql, (err, results) => {

        if (err) {
            console.error(err);

            return res.status(500).json({
                message: "Database Error!"
            });
        }

        res.json(results);
    });
});

// Start Server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});