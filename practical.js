const express = require("express");
const app = express();

app.use(express.json());

let users = [];

app.use((req, res, next) => {
  const time = new Date().toLocaleString();
  console.log(`Request received at: ${time}`);
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.json({
    message: "Server Running",
    time: new Date().toLocaleString()
  });
});

app.get("/users", (req, res) => {
  res.json({
    message: "Users fetched",
    data: users,
    time: new Date().toLocaleString()
  });
});

app.get("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const user = users[id];

  if (!user) {
    return res.json({
      message: "User not found",
      time: new Date().toLocaleString()
    });
  }

  res.json({
    message: "User fetched",
    data: user,
    time: new Date().toLocaleString()
  });
});

app.post("/users", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.json({
      message: "Name and email are required",
      time: new Date().toLocaleString()
    });
  }

  const exists = users.find(u => u.email === email);

  if (exists) {
    return res.json({
      message: "Email already exists",
      time: new Date().toLocaleString()
    });
  }

  users.push({ name, email });

  res.json({
    message: "User added",
    data: users,
    time: new Date().toLocaleString()
  });
});

app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (!users[id]) {
    return res.json({
      message: "User not found",
      time: new Date().toLocaleString()
    });
  }

  users.splice(id, 1);

  res.json({
    message: "User deleted",
    data: users,
    time: new Date().toLocaleString()
  });
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.json({
      message: "All fields required",
      time: new Date().toLocaleString()
    });
  }

  if (email === "admin@gmail.com" && password === "1234") {
    return res.json({
      message: "Login Success",
      time: new Date().toLocaleString()
    });
  }

  res.json({
    message: "Invalid Credentials",
    time: new Date().toLocaleString()
  });
});

app.listen(3000, () => {
  console.log(`Server running on port http://localhost:3000`);
});