import express from 'express';
import db from './db.js';
const router = express.Router();
router.get('/', (req,res)=>{
  const rows = db.prepare('SELECT * FROM channels ORDER BY id').all();
  res.json(rows);
});
export default router;
