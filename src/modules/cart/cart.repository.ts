import { readJsonFile, writeJsonFile } from '../../shared/utils/filedb';

const FILE = 'data/carts.json';

export default class CartRepo {
  async getByUser(userId: string) {
    const arr = await readJsonFile(FILE);
    return arr.find((c: any) => c.userId === userId);
  }

  async save(cart: any) {
    const arr = await readJsonFile(FILE);
    const idx = arr.findIndex((c: any) => c.cartId === cart.cartId);
    if (idx === -1) arr.push(cart);
    else arr[idx] = cart;
    await writeJsonFile(FILE, arr);
  }

  async deleteByUser(userId: string) {
    const arr = await readJsonFile(FILE);
    const filtered = arr.filter((c: any) => c.userId !== userId);
    await writeJsonFile(FILE, filtered);
  }
}
