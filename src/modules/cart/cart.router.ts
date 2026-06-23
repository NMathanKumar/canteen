import { Router } from 'express';
import { authenticate } from '../../shared/middleware/auth';
import CartService from './cart.service';

const router = Router();
const service = new CartService();

router.use(authenticate);

router.post('/', async (req: any, res) => {
  const cart = await service.addItem(req.user.sub, req.body);
  res.json({ success: true, data: cart });
});

router.put('/:cartId/item/:itemId', async (req: any, res) => {
  const cart = await service.updateItem(req.user.sub, req.params.cartId, req.params.itemId, req.body);
  res.json({ success: true, data: cart });
});

router.delete('/:cartId/item/:itemId', async (req: any, res) => {
  const cart = await service.removeItem(req.user.sub, req.params.cartId, req.params.itemId);
  res.json({ success: true, data: cart });
});

router.get('/', async (req: any, res) => {
  const cart = await service.getCart(req.user.sub);
  res.json({ success: true, data: cart });
});

router.delete('/', async (req: any, res) => {
  await service.clearCart(req.user.sub);
  res.json({ success: true });
});

export default router;
