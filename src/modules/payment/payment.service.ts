import PaymentRepo from './payment.repository';
import { v4 as uuidv4 } from 'uuid';

export default class PaymentService {
  repo = new PaymentRepo();

  async createRequest(userId: string, orderId: string, amount: number, method: string) {
    const now = new Date().toISOString();
    const p = {
      paymentId: uuidv4(),
      orderId,
      userId,
      amount,
      paymentMethod: method || 'card',
      transactionId: null,
      paymentStatus: 'PENDING',
      createdAt: now,
      updatedAt: now,
    };
    await this.repo.save(p);
    return p;
  }

  async confirm(paymentId: string, transactionId: string) {
    const p = await this.repo.get(paymentId);
    if (!p) throw { status: 404, message: 'Payment not found' };
    p.paymentStatus = 'SUCCESS';
    p.transactionId = transactionId;
    p.updatedAt = new Date().toISOString();
    await this.repo.save(p);
    return p;
  }

  async fail(paymentId: string) {
    const p = await this.repo.get(paymentId);
    if (!p) throw { status: 404, message: 'Payment not found' };
    p.paymentStatus = 'FAILED';
    p.updatedAt = new Date().toISOString();
    await this.repo.save(p);
    return p;
  }

  async refund(paymentId: string) {
    const p = await this.repo.get(paymentId);
    if (!p) throw { status: 404, message: 'Payment not found' };
    p.paymentStatus = 'REFUNDED';
    p.updatedAt = new Date().toISOString();
    await this.repo.save(p);
    return p;
  }

  async getByOrder(orderId: string) {
    return this.repo.findByOrder(orderId);
  }
}
