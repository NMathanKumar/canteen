import { readJsonFile, writeJsonFile } from '../../shared/utils/filedb';

const FILE = 'data/orders.json';

export default class OrderRepo {
  async save(order: any) {
    const arr = await readJsonFile(FILE);
    const idx = arr.findIndex((o: any) => o.orderId === order.orderId);
    if (idx === -1) arr.push(order);
    else arr[idx] = order;
    await writeJsonFile(FILE, arr);
  }

  async get(id: string) {
    const arr = await readJsonFile(FILE);
    return arr.find((o: any) => o.orderId === id);
  }

  async findByUser(userId: string) {
    const arr = await readJsonFile(FILE);
    return arr.filter((o: any) => o.userId === userId);
  }

  async listAll() {
    return readJsonFile(FILE);
  }
}
