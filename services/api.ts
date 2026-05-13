

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export const api = {
  async get<T>(data: T, ms = 400): Promise<T> {
    await delay(ms);
    return data;
  },

  async post<T>(data: T, ms = 400): Promise<T> {
    await delay(ms);
    return data;
  },

  async put<T>(data: T, ms = 400): Promise<T> {
    await delay(ms);
    return data;
  },

  async delete(ms = 400): Promise<void> {
    await delay(ms);
  },
};