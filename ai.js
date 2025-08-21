import express from 'express';
const router = express.Router();
router.post('/suggest-reply', async (req,res)=>{
  const { prompt } = req.body;
  const suggestion = `Thanks for reaching out! I can help with that. Could you share your order number so I can take a look?`;
  res.json({ suggestion });
});
export default router;
