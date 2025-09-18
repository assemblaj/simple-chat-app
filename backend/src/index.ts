import express, { Router, Request, Response } from 'express';
import messages from './routes/messages.js';

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json()); 
app.use(messages);

// Start the server 
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});


