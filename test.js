const { diff } = require("./index");

// ----------------------
// Test 1: Flat User Profile (primitives only)
// ----------------------
const oldUser = {
  id: 101,
  name: "Ritesh",
  age: 24,
  email: "ritesh@example.com",
  active: true,
  role: "user",
  country: "India",
};

const newUser = {
  id: 101,
  name: "Ritesh Malviya",
  age: 25,
  email: "ritesh@example.com",
  active: false,
  role: "admin",
  country: "India",
};

console.log("Test 1 - User Diff:");
console.log(JSON.stringify(diff(oldUser, newUser), null, 2));

// ----------------------
// Test 2: Nested Objects (deep diff)
// ----------------------
const oldConfig = {
  server: "api.example.com",
  port: 8080,
  secure: false,
  retries: 3,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer oldToken",
  },
  db: {
    host: "localhost",
    port: 5432,
    credentials: {
      user: "admin",
      password: "oldpass",
    },
  },
};

const newConfig = {
  server: "api.example.com",
  port: 443,
  secure: true,
  retries: 5,
  timeout: 4000,
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer newToken",
  },
  db: {
    host: "localhost",
    port: 5432,
    credentials: {
      user: "admin",
      password: "newpass",
    },
  },
};

console.log("\nTest 2 - Nested Config Diff:");
console.log(JSON.stringify(diff(oldConfig, newConfig), null, 2));

// ----------------------
// Test 3: Added and Deleted Keys
// ----------------------
const oldProduct = {
  id: 1,
  name: "Widget",
  price: 9.99,
  sku: "WGT-001",
};

const newProduct = {
  id: 1,
  name: "Widget Pro",
  price: 14.99,
  category: "Electronics", // added
  // sku removed
};

console.log("\nTest 3 - Added / Deleted Keys:");
console.log(JSON.stringify(diff(oldProduct, newProduct), null, 2));

// ----------------------
// Test 4: Array of Primitives
// ----------------------
const oldSettings = {
  tags: ["js", "node", "api"],
  scores: [10, 20, 30],
};

const newSettings = {
  tags: ["js", "node", "typescript"], // changed index 2
  scores: [10, 20, 30, 40],           // added index 3
};

console.log("\nTest 4 - Array of Primitives Diff:");
console.log(JSON.stringify(diff(oldSettings, newSettings), null, 2));

// ----------------------
// Test 5: Array of Objects
// ----------------------
const oldOrder = {
  id: "ORD-99",
  items: [
    { productId: "A1", qty: 2, price: 5.0 },
    { productId: "B2", qty: 1, price: 10.0 },
    { productId: "C3", qty: 3, price: 7.5 },
  ],
};

const newOrder = {
  id: "ORD-99",
  items: [
    { productId: "A1", qty: 4, price: 5.0 },  // qty changed
    { productId: "B2", qty: 1, price: 12.0 }, // price changed
    { productId: "D4", qty: 2, price: 8.0 },  // entirely different item
  ],
};

console.log("\nTest 5 - Array of Objects Diff:");
console.log(JSON.stringify(diff(oldOrder, newOrder), null, 2));

// ----------------------
// Test 6: Mixed nested + arrays
// ----------------------
const oldProfile = {
  username: "ritesh",
  address: {
    city: "Mumbai",
    zip: "400001",
  },
  roles: ["viewer", "editor"],
  meta: {
    logins: 5,
    devices: ["mobile", "desktop"],
  },
};

const newProfile = {
  username: "ritesh",
  address: {
    city: "Pune",       // changed
    zip: "411001",      // changed
  },
  roles: ["viewer", "editor", "admin"], // added element
  meta: {
    logins: 10,          // changed
    devices: ["mobile"], // removed "desktop"
  },
};

console.log("\nTest 6 - Mixed Nested + Arrays Diff:");
console.log(JSON.stringify(diff(oldProfile, newProfile), null, 2));
