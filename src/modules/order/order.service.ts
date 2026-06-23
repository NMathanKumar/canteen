import OrderRepo from './order.repository';
import CartRepo from '../cart/cart.repository';
import { v4 as uuidv4 } from 'uuid';

const VALID_STATUSES = ['PLACED', 'ACCEPTED', 'PREPARING', 'READY', 'DELIVERED', 'CANCELLED'];

export default class OrderService {
  repo = new OrderRepo();
  cartRepo = new CartRepo();

  async placeOrder(userId: string) {
    const cart = await this.cartRepo.getByUser(userId);
    if (!cart || !cart.items.length) throw { status: 400, message: 'Cart empty' };
    const order = {
      orderId: uuidv4(),
      userId,
      items: cart.items,
      totalAmount: cart.subtotal + cart.tax,
      paymentStatus: 'PENDING',
      orderStatus: 'PLACED',
      pickupTime: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await this.repo.save(order);
    await this.cartRepo.deleteByUser(userId);
    return order;
  }

  async getUserOrders(userId: string) {
    return this.repo.findByUser(userId);
  }

  async getById(id: string) {
    return this.repo.get(id);
  }

  async updateStatus(id: string, status: string) {
    if (!VALID_STATUSES.includes(status)) throw { status: 400, message: 'Invalid status' };
    const order = await this.repo.get(id);
    if (!order) throw { status: 404, message: 'Order not found' };
    order.orderStatus = status;
    order.updatedAt = new Date().toISOString();
    await this.repo.save(order);
    return order;
  }

  async cancelOrder(userId: string, id: string) {
    const order = await this.repo.get(id);
    if (!order) throw { status: 404, message: 'Order not found' };
    if (order.userId !== userId) throw { status: 403, message: 'Forbidden' };
    order.orderStatus = 'CANCELLED';
    order.updatedAt = new Date().toISOString();
    await this.repo.save(order);
  }

  async getAllOrders() {
    return this.repo.listAll();
  }
}
