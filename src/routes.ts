import { Application } from 'express';
import healthRouter from './modules/health/health.router';
import authRouter from './modules/auth/auth.router';
import menuRouter from './modules/menu/menu.router';
import cartRouter from './modules/cart/cart.router';
import orderRouter from './modules/order/order.router';
import paymentRouter from './modules/payment/payment.router';

export function initRoutes(app: Application) {
  app.use('/health', healthRouter);
  app.use('/auth', authRouter);
  app.use('/menu', menuRouter);
  app.use('/cart', cartRouter);
  app.use('/orders', orderRouter);
  app.use('/payments', paymentRouter);
}
