const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("./config/makeup.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS makeup (
        id INTEGER PRIMARY KEY,
        brandName TEXT NOT NULL,
        productName TEXT NOT NULL,
        category TEXT NOT NULL
    )
`);

module.exports = db;