const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

//fake database still going to remove it 
let users = [
    {username: "admin1", password: "1234", role: "admin"},
    {username: "user1", password: "1234", role: "resident", apartment: "A101"}
];

// Existing login route
app.post("/login", (req, res) => {
    const {username, password, role} = req.body;
    let user = users.find(u =>
        u.username === username &&
        u.password === password &&
        u.role === role
    );

    if(user){
        res.json({message: "Login successful", role: user.role});
    } else {
        res.json({message: "Invalid username, password or role"});
    }
});




app.post("/signup", (req, res) => {
    const {username, password, role, apartment} = req.body;

    let existingUser = users.find(u => u.username === username);

    if(existingUser){
        return res.json({message: "User already exists"});
    }

    let newUser = {username, password, role};

    // Only add apartment for residents
    if(role === "resident"){
        newUser.apartment = apartment;
    }

    users.push(newUser);

    res.json({message: "User created successfully"});
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});

const twilio = require("twilio");

const client = twilio("ACCOUNT_SID", "AUTH_TOKEN");

function sendSMSAlert(message){
    client.messages.create({
        body: message,
        from: "+1234567890", // Twilio number
        to: "+278XXXXXXXX"   // Your phone number
    })
    .then(msg => console.log("SMS sent:", msg.sid))
    .catch(err => console.log(err));
}

if(temp > 35){
    sendSMSAlert("🔥 High temperature detected!");
}
let alertSent = false;

if((temp > 35 || gas < 20) && !alertSent){
    sendEmailAlert("Critical condition!");
    alertSent = true;
}

/*if(gas < 20){
    // Low gas (warning)
}

if(pressure > 80){
    // Dangerous pressure
}*/
// server.js
// server.js
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let messages = []; // Store chat messages

let apartments = [
  {name: "A101", gas: 70, temp: 25},
  {name: "A102", gas: 50, temp: 28},
];

// GET messages for a resident
app.get('/messages/:resident', (req, res) => {
  const resident = req.params.resident;
  const residentMessages = messages.filter(m => m.resident === resident);
  res.json(residentMessages);
});

// POST a new message
app.post('/messages', (req, res) => {
  const { from, resident, message } = req.body;
  messages.push({ from, resident, message, time: new Date().toLocaleTimeString() });
  res.json({ status: 'ok' });
});

// GET apartment info (for charts)
app.get('/apartments', (req, res) => {
  res.json(apartments);
});

// Simulate apartment changes
setInterval(() => {
  apartments.forEach(a => {
    a.gas -= Math.random() * 2;
    a.temp += Math.random() * 2 - 1;
  });
}, 3000);

app.listen(3000, () => console.log('Server running on http://localhost:3000'));