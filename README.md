# json-diff-mini

A super lightweight utility to find differences between two JSON objects.  
Supports deep/nested objects, arrays of primitives, arrays of objects, and added/deleted keys — returns only what changed in a clean, readable format.

---

## 📦 Installation
```bash
npm install json-diff-mini
```

---

## 🚀 Usage

### Flat object diff
```js
const { diff } = require("json-diff-mini");

const oldUser = { name: "Ritesh", age: 24, role: "user" };
const newUser = { name: "Ritesh Malviya", age: 25, role: "admin" };

console.log(diff(oldUser, newUser));
/*
{
  name: { from: "Ritesh", to: "Ritesh Malviya" },
  age:  { from: 24, to: 25 },
  role: { from: "user", to: "admin" }
}
*/
```

### Nested object diff
```js
const oldConfig = {
  port: 8080,
  db: { host: "localhost", credentials: { password: "oldpass" } }
};
const newConfig = {
  port: 443,
  db: { host: "localhost", credentials: { password: "newpass" } }
};

console.log(diff(oldConfig, newConfig));
/*
{
  port: { from: 8080, to: 443 },
  db: {
    credentials: {
      password: { from: "oldpass", to: "newpass" }
    }
  }
}
*/
```

### Array of objects diff
```js
const oldOrder = {
  items: [
    { productId: "A1", qty: 2 },
    { productId: "B2", qty: 1 }
  ]
};
const newOrder = {
  items: [
    { productId: "A1", qty: 4 },  // qty changed
    { productId: "B2", qty: 1 }   // unchanged
  ]
};

console.log(diff(oldOrder, newOrder));
/*
{
  items: {
    from: [...],
    to: [...],
    changes: [
      { index: 0, type: "modified", diff: { qty: { from: 2, to: 4 } } }
    ]
  }
}
*/
```

### Added / deleted keys
```js
const a = { id: 1, name: "Widget", sku: "WGT-001" };
const b = { id: 1, name: "Widget Pro", category: "Electronics" };

console.log(diff(a, b));
/*
{
  name:     { from: "Widget", to: "Widget Pro" },
  sku:      { from: "WGT-001", to: undefined },
  category: { from: undefined, to: "Electronics" }
}
*/
```

---

## ✨ Features

* 🔥 Lightweight (no dependencies)
* 🧩 Simple `{ from, to }` format for primitive changes
* 🔍 Deep diff for arbitrarily nested objects
* 📋 Array diff with per-index `added` / `removed` / `modified` change entries
* ➕ Detects added and deleted keys (shows `undefined` for missing side)
* ⚡ Works out-of-the-box in Node.js/JavaScript projects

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
