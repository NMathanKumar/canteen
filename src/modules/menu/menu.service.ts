import MenuRepo from './menu.repository';
import { v4 as uuidv4 } from 'uuid';

export default class MenuService {
  repo = new MenuRepo();

  async add(payload: any) {
    const now = new Date().toISOString();
    const item = {
      foodId: uuidv4(),
      name: payload.name,
      description: payload.description || '',
      category: payload.category || 'general',
      price: payload.price || 0,
      imageUrl: payload.imageUrl || '',
      available: payload.available ?? true,
      preparationTime: payload.preparationTime || 10,
      createdAt: now,
      updatedAt: now,
    };
    await this.repo.create(item);
    return item;
  }

  async update(id: string, payload: any) {
    const item = await this.repo.get(id);
    if (!item) throw { status: 404, message: 'Not found' };
    const updated = { ...item, ...payload, updatedAt: new Date().toISOString() };
    await this.repo.update(id, updated);
    return updated;
  }

  async delete(id: string) {
    await this.repo.delete(id);
  }

  async list(filter: any = {}) {
    return this.repo.list(filter);
  }

  async getById(id: string) {
    return this.repo.get(id);
  }
}
