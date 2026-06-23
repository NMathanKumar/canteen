import { Router } from 'express';
import { authenticate, authorize } from '../../shared/middleware/auth';
import OrderService from './order.service';

const router = Router();
const service = new OrderService();

router.post('/', authenticate, async (req: any, res) => {
  const order = await service.placeOrder(req.user.sub);
  res.json({ success: true, data: order });
});

router.get('/', authenticate, async (req: any, res) => {
  const orders = await service.getUserOrders(req.user.sub);
  res.json({ success: true, data: orders });
});

router.get('/:id', authenticate, async (req: any, res) => {
  const order = await service.getById(req.params.id);
  res.json({ success: true, data: order });
});

router.put('/:id/status', authenticate, authorize(['admin']), async (req: any, res) => {
  const order = await service.updateStatus(req.params.id, req.body.status);
  res.json({ success: true, data: order });
});

router.delete('/:id', authenticate, async (req: any, res) => {
  await service.cancelOrder(req.user.sub, req.params.id);
  res.json({ success: true });
});

router.get('/admin/all', authenticate, authorize(['admin']), async (req: any, res) => {
  const orders = await service.getAllOrders();
  res.json({ success: true, data: orders });
});

export default router;
