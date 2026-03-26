import Database from 'better-sqlite3';
const db = new Database('data/products.db');
const news = db.prepare('SELECT * FROM news').all();
console.log(JSON.stringify(news, null, 2));
