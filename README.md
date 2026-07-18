# Event Registration System

## Overview

Event Registration System is a web application built using Node.js, Express.js, HTML, CSS, JavaScript, and MySQL. It allows users to register for events by submitting their details through a registration form. The application validates user inputs and stores registration data securely in a MySQL database.

## Features

- User-friendly event registration form
- Event selection using dropdown menu
- Form validation
  - Name validation
  - Gmail address validation
  - 10-digit phone number validation
- MySQL database integration
- Store registration details permanently
- View all registrations through API endpoint
- Duplicate registration prevention using unique email constraint
- REST API based backend

## Tech Stack

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MySQL

### Version Control
- Git
- GitHub

## Project Structure

```text
EventRegistration/
├── index.html
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation

### 1. Clone Repository

```bash
git clone https://github.com/Varshitha5ac/EventRegistration.git
cd EventRegistration
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Database

Login to MySQL:

```bash
mysql -u root -p
```

Create database:

```sql
CREATE DATABASE event_registration;

USE event_registration;

CREATE TABLE registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(15),
    event_name VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Configure Database Connection

Update database credentials in `server.js`:

```js
const db = mysql.createConnection({
    host: "localhost",
    user: "YOUR_USERNAME",
    password: "YOUR_PASSWORD",
    database: "event_registration"
});
```

### 5. Start Server

```bash
node server.js
```

Server runs at:

```text
http://localhost:3000
```

## API Endpoints

### Home Page

```http
GET /
```

Loads the event registration form.

### Register for Event

```http
POST /register
```

Request Body:

```json
{
  "name": "John Doe",
  "email": "johndoe@gmail.com",
  "phone": "9876543210",
  "event": "Hackathon"
}
```

Response:

```json
{
  "message": "Registration Successful!"
}
```

### View Registrations

```http
GET /registrations
```

Returns all registered users.

## Validation Rules

- Name must contain at least 3 characters
- Only valid Gmail addresses are accepted
- Phone number must contain exactly 10 digits
- Event selection is mandatory

## Sample Workflow

1. User opens the registration page.
2. User enters registration details.
3. Validation checks are performed.
4. Data is stored in MySQL.
5. Success message is displayed.
6. Admin can view registrations through the API.

## Future Enhancements

- Admin Dashboard
- Search Registrations
- Edit/Delete Registrations
- Export Registrations to Excel
- Email Confirmation
- QR Code Generation
- Authentication and Authorization
- Event Capacity Management

## Author

**Varshitha Narla**

GitHub: https://github.com/Varshitha5ac
