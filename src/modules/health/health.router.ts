import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ success: true, uptime: process.uptime() });
});

export default router;
