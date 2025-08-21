import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server as IOServer } from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';

import authRouter, { authMiddleware } from './auth.js';
import channelsRouter from './channels.js';
import messagesRouter from './messages.js';
import ordersRouter from './orders.js';
import integrationsRouter from './integrations.js';
import aiRouter from './ai.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '2mb' }));

const server = http.createServer(app);
const io = new IOServer(server, { cors: { origin: '*' } });
app.use((req,res,next)=>{ req.io = io; next(); });

app.use('/api/auth', authRouter);
app.use('/api/channels', authMiddleware, channelsRouter);
app.use('/api/messages', authMiddleware, messagesRouter);
app.use('/api/orders', authMiddleware, ordersRouter);
app.use('/api/integrations', authMiddleware, integrationsRouter);
app.use('/api/ai', authMiddleware, aiRouter);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_DIR = path.join(__dirname, '../frontend');
app.use(express.static(FRONTEND_DIR));
app.get('*', (req,res)=>{
  res.sendFile(path.join(FRONTEND_DIR, 'index.html'));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, ()=> console.log(`Server running on http://localhost:${PORT}`));
