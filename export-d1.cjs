const Database = require('better-sqlite3');
const fs = require('fs');

const db = new Database('data/products.db');

let sql = `
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS settings;
DROP TABLE IF EXISTS news;

CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  desc TEXT NOT NULL,
  img TEXT NOT NULL,
  category TEXT NOT NULL,
  isFeatured BOOLEAN DEFAULT 0
);

CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE news (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  img TEXT NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
`;

const settings = db.prepare('SELECT * FROM settings').all();
for (const s of settings) {
  sql += `INSERT INTO settings (key, value) VALUES ('${s.key}', '${s.value.replace(/'/g, "''")}');\n`;
}

const products = db.prepare('SELECT * FROM products').all();
for (const p of products) {
  sql += `INSERT INTO products (id, title, desc, img, category, isFeatured) VALUES (${p.id}, '${p.title.replace(/'/g, "''")}', '${p.desc.replace(/'/g, "''")}', '${p.img.replace(/'/g, "''")}', '${p.category.replace(/'/g, "''")}', ${p.isFeatured});\n`;
}

const news = db.prepare('SELECT * FROM news').all();
for (const n of news) {
  sql += `INSERT INTO news (id, title, slug, excerpt, content, img, createdAt) VALUES (${n.id}, '${n.title.replace(/'/g, "''")}', '${n.slug.replace(/'/g, "''")}', '${n.excerpt.replace(/'/g, "''")}', '${n.content.replace(/'/g, "''")}', '${n.img.replace(/'/g, "''")}', '${n.createdAt}');\n`;
}

fs.writeFileSync('schema.sql', sql);
console.log('schema.sql generated successfully');
