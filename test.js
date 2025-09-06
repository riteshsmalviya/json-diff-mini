const { diff } = require("./index");

// ----------------------
// Test 1: User Profile
// ----------------------
const oldUser = {
  id: 101,
  name: "Ritesh",
  age: 24,
  email: "ritesh@example.com",
  active: true,
  role: "user",
  country: "India"
};

const newUser = {
  id: 101,
  name: "Ritesh Malviya",
  age: 25,
  email: "ritesh@example.com",
  active: false,
  role: "admin",
  country: "India"
};

console.log("User Diff:", diff(oldUser, newUser));

// ----------------------
// Test 3: API Config
// ----------------------
const oldConfig = {
  server: "api.example.com",
  port: 8080,
  secure: false,
  retries: 3,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer oldToken"
  }
};

const newConfig = {
  server: "api.example.com",
  port: 443,
  secure: true,
  retries: 5,
  timeout: 4000,
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer newToken"
  }
};

console.log("Config Diff:", diff(oldConfig, newConfig));
