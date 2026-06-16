import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync(":memory:");

db.exec(`CREATE TABLE users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE,
        password TEXT,
        role TEXT DEFAULT GUEST
    )`);

db.exec(`CREATE TABLE articles(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        articleImage TEXT,
        articleTitle TEXT UNIQUE, 
        articleContent TEXT
    )`);

db.exec(`CREATE TABLE brands(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        brandImage TEXT UNIQUE,
        brandName TEXT UNIQUE
    )`);

db.exec(`CREATE TABLE productCategory(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        categoryImage TEXT,
        categoryName TEXT UNIQUE
    )`);

db.exec(`CREATE TABLE products(
        id INTEGER PRIMARY KEY AUTOINCREMENT, 
        category_id INTEGER,
        brand_id INTEGER,
        productImage TEXT,
        productName TEXT UNIQUE,
        productPrice DECIMAL(10,2),
        productDescription TEXT,
        stock INTEGER DEFAULT 1,
        FOREIGN KEY(category_id) REFERENCES productCategory(id) ON DELETE CASCADE,
        FOREIGN KEY(brand_id) REFERENCES brands(id) ON DELETE CASCADE
    )`);

export default db;
