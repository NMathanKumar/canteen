import { Router } from 'express';
import { authenticate, authorize } from '../../shared/middleware/auth';
import MenuService from './menu.service';

const router = Router();
const service = new MenuService();

router.post('/', authenticate, authorize(['admin']), async (req, res) => {
  const item = await service.add(req.body);
  res.json({ success: true, data: item });
});

router.put('/:id', authenticate, authorize(['admin']), async (req, res) => {
  const item = await service.update(req.params.id, req.body);
  res.json({ success: true, data: item });
});

router.delete('/:id', authenticate, authorize(['admin']), async (req, res) => {
  await service.delete(req.params.id);
  res.json({ success: true });
});

router.get('/', async (req, res) => {
  const { category, q } = req.query as any;
  const items = await service.list({ category, q });
  res.json({ success: true, data: items });
});

router.get('/:id', async (req, res) => {
  const item = await service.getById(req.params.id);
  res.json({ success: true, data: item });
});

export default router;
