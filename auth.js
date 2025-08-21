import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from './db.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

(function ensureAdmin(){
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPass = process.env.ADMIN_PASSWORD || '123456';
  const row = db.prepare('SELECT id FROM users WHERE email = ?').get(adminEmail);
  if(!row){
    const hash = bcrypt.hashSync(adminPass, 10);
    db.prepare('INSERT INTO users (email,password_hash) VALUES (?,?)').run(adminEmail, hash);
    console.log('Seeded admin user:', adminEmail);
  }
})();

router.post('/register', (req,res)=>{
  const { email, password } = req.body;
  if(!email || !password) return res.status(400).json({error:'Missing email/password'});
  try{
    const hash = bcrypt.hashSync(password,10);
    db.prepare('INSERT INTO users (email,password_hash) VALUES (?,?)').run(email, hash);
    return res.json({ ok:true });
  }catch(e){
    return res.status(400).json({ error: 'User exists?' });
  }
});

router.post('/login', (req,res)=>{
  const { email, password } = req.body;
  const row = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if(!row) return res.status(401).json({error:'Invalid credentials'});
  const ok = bcrypt.compareSync(password, row.password_hash);
  if(!ok) return res.status(401).json({error:'Invalid credentials'});
  const token = jwt.sign({ uid: row.id, email: row.email }, JWT_SECRET, { expiresIn: '2d' });
  res.json({ token });
});

export function authMiddleware(req,res,next){
  const hdr = req.headers.authorization || '';
  const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : null;
  if(!token) return res.status(401).json({error:'No token'});
  try{
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  }catch{
    res.status(401).json({error:'Invalid token'});
  }
}

export default router;
