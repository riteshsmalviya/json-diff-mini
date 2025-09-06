# json-diff-mini

A super lightweight utility to find differences between two JSON objects.  
It returns only the changed keys in a simple `{ from, to }` format — perfect for configs, APIs, testing, and audits.

---

## 📦 Installation
```bash
npm install json-diff-mini
````

---

## 🚀 Usage

```js
const { diff } = require("json-diff-mini");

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

console.log(diff(oldUser, newUser));
/*
Output:
{
  name: { from: "Ritesh", to: "Ritesh Malviya" },
  age: { from: 24, to: 25 },
  active: { from: true, to: false },
  role: { from: "user", to: "admin" }
}
*/
```

---

## ✨ Features

* 🔥 Lightweight (\~1KB, no dependencies)
* 🧩 Simple `{ from, to }` format
* ⚡ Fast comparison for JSON objects
* 🛠 Works out-of-the-box in Node.js/JavaScript projects

---

## 🏭 Industry Use Cases

### 1. API Response Validation

Compare old vs new API responses to detect breaking changes in CI/CD.

### 2. Configuration Management

Identify differences between environment configs before deployment (Kubernetes, Terraform, etc.).

### 3. Data Migration & Sync

Check what really changed in a record before updating databases → saves unnecessary writes.

### 4. Debugging in Production

Easily spot changes between working vs broken JSON states without scanning 1000+ lines.

### 5. Testing & QA Automation

Use in snapshot testing to auto-fail if JSON output differs from expected.

### 6. Audit Logging

Log **only changed fields** (`from → to`) instead of entire records for compliance (fintech, healthcare, etc.).

### 7. Version Control for Data

Track changes between versions of JSON documents or product catalogs.

### 8. Frontend State Management

Debug previous vs new state in React/Angular apps and highlight only changed keys in UI.

---

## 📜 License

MIT © 2025 \Ritesh Malviya

```
