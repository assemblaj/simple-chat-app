import Database from 'better-sqlite3';

const db = new Database("./db/messages.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY, 
        username TEXT NOT NULL, 
        message TEXT NOT NULL, 
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
`)