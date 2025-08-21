import express from 'express';
import db from './db.js';
const router = express.Router();
router.get('/', (req,res)=>{
  const rows = db.prepare('SELECT * FROM orders ORDER BY id DESC LIMIT 200').all();
  res.json(rows);
});
router.post('/', (req,res)=>{
  const { marketplace, order_id, customer, total, status } = req.body;
  if(!marketplace || !order_id) return res.status(400).json({error:'Missing fields'});
  const info = db.prepare('INSERT INTO orders (marketplace,order_id,customer,total,status) VALUES (?,?,?,?,?)')
    .run(marketplace, order_id, customer||null, total||0, status||'created');
  const row = db.prepare('SELECT * FROM orders WHERE id = ?').get(info.lastInsertRowid);
  res.json(row);
});
export default router;
