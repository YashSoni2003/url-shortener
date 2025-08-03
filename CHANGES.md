# Changelog: PostgreSQL to In-Memory Refactor

## ✅ Overview
This project was initially built using Sequelize and PostgreSQL. All database functionality has now been refactored to use a simple in-memory store (`models/store.js`) to simplify development and remove database dependencies.

---

## 📦 Removed
- `models/index.js`
- `models/url.js` (PostgreSQL model definition)
- `config/config.json` (Sequelize DB config)
- Sequelize and `pg` package dependencies
- All Sequelize logic (e.g., `.sync()`, `findAll()`, `create()`)

---

## 📁 Added

### `models/store.js`

```js
// models/store.js
const urls = {};
module.exports = { urls };
