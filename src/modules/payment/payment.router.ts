import { Router } from 'express';
import { authenticate } from '../../shared/middleware/auth';
import PaymentService from './payment.service';

const router = Router();
const service = new PaymentService();

router.post('/request', authenticate, async (req: any, res) => {
  const payment = await service.createRequest(req.user.sub, req.body.orderId, req.body.amount, req.body.method);
  res.json({ success: true, data: payment });
});

router.post('/:id/confirm', authenticate, async (req: any, res) => {
  const p = await service.confirm(req.params.id, req.body.transactionId);
  res.json({ success: true, data: p });
});

router.post('/:id/fail', authenticate, async (req: any, res) => {
  const p = await service.fail(req.params.id);
  res.json({ success: true, data: p });
});

router.post('/:id/refund', authenticate, async (req: any, res) => {
  const p = await service.refund(req.params.id);
  res.json({ success: true, data: p });
});

router.get('/order/:orderId', authenticate, async (req: any, res) => {
  const p = await service.getByOrder(req.params.orderId);
  res.json({ success: true, data: p });
});

export default router;
