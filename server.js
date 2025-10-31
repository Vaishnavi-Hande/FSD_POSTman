const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json()); // IMPORTANT to read JSON body

let users = [
  { id: 1, name: "Vaishnavi", email: "vaishnavi@example.com" },
  { id: 2, name: "Priya", email: "priya@example.com" }
];

app.get("/", (req, res) => {
  res.send("API is working ✅");
});

// Get all users
app.get("/users", (req, res) => {
  res.json(users);
});

// Get user by ID
app.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).send("User not found ❌");
  res.json(user);
});

// Create user
app.post("/users", (req, res) => {
  if (!req.body.name || !req.body.email) {
    return res.status(400).send("Name & Email required ❗");
  }

  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

// Update user
app.put("/users/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).send("User not found ❌");

  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;

  res.json(user);
});

// Delete user
app.delete("/users/:id", (req, res) => {
  users = users.filter(u => u.id != req.params.id);
  res.send("User deleted ✅");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
