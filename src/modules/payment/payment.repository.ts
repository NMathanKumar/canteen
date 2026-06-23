import { readJsonFile, writeJsonFile } from '../../shared/utils/filedb';

const FILE = 'data/payments.json';

export default class PaymentRepo {
  async save(p: any) {
    const arr = await readJsonFile(FILE);
    const idx = arr.findIndex((x: any) => x.paymentId === p.paymentId);
    if (idx === -1) arr.push(p);
    else arr[idx] = p;
    await writeJsonFile(FILE, arr);
  }

  async get(id: string) {
    const arr = await readJsonFile(FILE);
    return arr.find((x: any) => x.paymentId === id);
  }

  async findByOrder(orderId: string) {
    const arr = await readJsonFile(FILE);
    return arr.filter((x: any) => x.orderId === orderId);
  }
}
