import CartRepo from './cart.repository';
import MenuRepo from '../menu/menu.repository';
import { v4 as uuidv4 } from 'uuid';

export default class CartService {
  repo = new CartRepo();
  menu = new MenuRepo();

  async addItem(userId: string, payload: any) {
    const cart = (await this.repo.getByUser(userId)) || { cartId: uuidv4(), userId, items: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    const food = await this.menu.get(payload.foodId);
    if (!food) throw { status: 404, message: 'Food not found' };
    const existing = cart.items.find((i: any) => i.foodId === payload.foodId);
    if (existing) existing.quantity += payload.quantity || 1;
    else cart.items.push({ itemId: uuidv4(), foodId: payload.foodId, quantity: payload.quantity || 1, price: food.price });
    cart.updatedAt = new Date().toISOString();
    await this.repo.save(cart);
    return this.calculate(cart);
  }

  async updateItem(userId: string, cartId: string, itemId: string, payload: any) {
    const cart = await this.repo.getByUser(userId);
    if (!cart || cart.cartId !== cartId) throw { status: 404, message: 'Cart not found' };
    const item = cart.items.find((i: any) => i.itemId === itemId);
    if (!item) throw { status: 404, message: 'Item not found' };
    item.quantity = payload.quantity || item.quantity;
    cart.updatedAt = new Date().toISOString();
    await this.repo.save(cart);
    return this.calculate(cart);
  }

  async removeItem(userId: string, cartId: string, itemId: string) {
    const cart = await this.repo.getByUser(userId);
    if (!cart || cart.cartId !== cartId) throw { status: 404, message: 'Cart not found' };
    cart.items = cart.items.filter((i: any) => i.itemId !== itemId);
    cart.updatedAt = new Date().toISOString();
    await this.repo.save(cart);
    return this.calculate(cart);
  }

  async getCart(userId: string) {
    const cart = (await this.repo.getByUser(userId)) || { cartId: uuidv4(), userId, items: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    return this.calculate(cart);
  }

  async clearCart(userId: string) {
    await this.repo.deleteByUser(userId);
  }

  calculate(cart: any) {
    const subtotal = cart.items.reduce((s: number, it: any) => s + it.price * it.quantity, 0);
    const tax = +(subtotal * 0.05).toFixed(2);
    const total = +(subtotal + tax).toFixed(2);
    return { ...cart, subtotal, tax, totalAmount: total };
  }
}
