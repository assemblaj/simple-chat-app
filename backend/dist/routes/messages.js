import Database from 'better-sqlite3';
import { Router } from 'express';
const messages = Router();
console.log(process.env.DB_DIR);
const DB_DIR = process.env.DB_DIR || './db/messages.db';
console.log(DB_DIR);
const db = new Database(DB_DIR);
db.pragma('journal_mod = VAL');
const addMessage = `
        INSERT INTO messages (username, message)
        VALUES (?, ?);
    `;
const addMessagePrepared = db.prepare(addMessage);
const getMessagesPrepared = db.prepare("SELECT * FROM messages;");
const ROOT = '/api';
messages.post(`${ROOT}/messages`, (req, res) => {
    const curMessage = req.body;
    console.log(curMessage);
    addMessagePrepared.run(curMessage.username, curMessage.message);
    res.json({ message: 'Data received successfully!', data: curMessage });
});
messages.get(`${ROOT}/messages`, (req, res) => {
    const result = getMessagesPrepared.all();
    console.log(result);
    res.json({ messages: result });
});
export default messages;
