import { readJsonFile, writeJsonFile } from '../../shared/utils/filedb';

const FILE = 'data/menu.json';

export default class MenuRepo {
  async create(item: any) {
    const arr = await readJsonFile(FILE);
    arr.push(item);
    await writeJsonFile(FILE, arr);
  }

  async get(id: string) {
    const arr = await readJsonFile(FILE);
    return arr.find((i: any) => i.foodId === id);
  }

  async update(id: string, updated: any) {
    const arr = await readJsonFile(FILE);
    const idx = arr.findIndex((i: any) => i.foodId === id);
    if (idx === -1) throw { status: 404, message: 'Not found' };
    arr[idx] = updated;
    await writeJsonFile(FILE, arr);
  }

  async delete(id: string) {
    const arr = await readJsonFile(FILE);
    const filtered = arr.filter((i: any) => i.foodId !== id);
    await writeJsonFile(FILE, filtered);
  }

  async list(filter: any = {}) {
    const arr = await readJsonFile(FILE);
    let res = arr;
    if (filter.category) res = res.filter((r: any) => r.category === filter.category);
    if (filter.q) res = res.filter((r: any) => r.name.toLowerCase().includes(filter.q.toLowerCase()));
    return res;
  }
}
