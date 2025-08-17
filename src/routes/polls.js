import { Router } from 'express';
import Poll from '../models/Poll.js';
const router = Router();
router.post('/', async (req,res)=>{ const p = await Poll.create(req.body); res.status(201).json(p); });
router.get('/', async (req,res)=>{ const list = await Poll.find().sort({createdAt:-1}); res.json(list); });
router.get('/:id', async (req,res)=>{ const p = await Poll.findById(req.params.id); if(!p) return res.status(404).end(); res.json(p); });
router.post('/:id/vote', async (req,res)=>{
  const { choices } = req.body; // array of indexes or single index
  const poll = await Poll.findById(req.params.id);
  if(!poll) return res.status(404).end();
  const idxs = Array.isArray(choices)?choices:[choices];
  if(!poll.allowMultiple && idxs.length>1) return res.status(400).json({ message:'Multiple choices not allowed' });
  idxs.forEach(i => { if (poll.options[i]) poll.options[i].votes = (poll.options[i].votes||0)+1; });
  await poll.save();
  res.json(poll);
});
export default router;
