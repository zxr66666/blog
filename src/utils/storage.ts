// 本地存储管理
interface StorageItem {
  value: any;
  timestamp: number;
  expiry?: number; // 过期时间（毫秒）
}

const PREFIX = 'blog_';

export const storage = {
  set: (key: string, value: any, expiry?: number) => {
    const item: StorageItem = {
      value,
      timestamp: Date.now(),
      expiry,
    };
    localStorage.setItem(PREFIX + key, JSON.stringify(item));
  },

  get: (key: string) => {
    const item = localStorage.getItem(PREFIX + key);
    if (!item) return null;

    try {
      const parsed: StorageItem = JSON.parse(item);

      // 检查是否过期
      if (parsed.expiry && Date.now() - parsed.timestamp > parsed.expiry) {
        localStorage.removeItem(PREFIX + key);
        return null;
      }

      return parsed.value;
    } catch (error) {
      console.error('Failed to parse storage item:', error);
      return null;
    }
  },

  remove: (key: string) => {
    localStorage.removeItem(PREFIX + key);
  },

  clear: () => {
    const keys = Object.keys(localStorage);
    keys.forEach((key) => {
      if (key.startsWith(PREFIX)) {
        localStorage.removeItem(key);
      }
    });
  },

  setUser: (user: any) => {
    storage.set('user', user);
  },

  getUser: () => {
    return storage.get('user');
  },

  setToken: (token: string) => {
    storage.set('token', token);
  },

  getToken: () => {
    return storage.get('token');
  },

  removeToken: () => {
    storage.remove('token');
  },
};
