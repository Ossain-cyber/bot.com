import express from 'express';
import db from './db.js';
const router = express.Router();
router.get('/', (req,res)=>{
  const { channel } = req.query;
  let rows;
  if(channel){
    rows = db.prepare('SELECT * FROM messages WHERE channel_key = ? ORDER BY id DESC LIMIT 200').all(channel);
  } else {
    rows = db.prepare('SELECT * FROM messages ORDER BY id DESC LIMIT 200').all();
  }
  res.json(rows);
});
router.post('/', (req,res)=>{
  const { channel_key, customer, subject, body } = req.body;
  if(!channel_key || !body) return res.status(400).json({error:'Missing fields'});
  const info = db.prepare('INSERT INTO messages (channel_key,direction,customer,subject,body) VALUES (?,?,?,?,?)')
    .run(channel_key,'out',customer||null,subject||null,body);
  const msg = db.prepare('SELECT * FROM messages WHERE id = ?').get(info.lastInsertRowid);
  req.io.emit('message:new', msg);
  res.json(msg);
});
export default router;
