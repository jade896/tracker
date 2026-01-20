const DB_NAME = 'consultation-tracker';
const DB_VERSION = 1;
const STORE_NAME = 'records';

class DatabaseService {
  constructor() {
    this.db = null;
  }

  /**
   * 初始化数据库
   */
  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => {
        console.error('Database opening error:', request.error);
        reject(request.error);
      };

      request.onsuccess = () => {
        this.db = request.result;
        console.log('Database opened successfully');
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;

        // 创建records对象存储
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, {
            keyPath: 'id',
            autoIncrement: false
          });

          // 创建索引
          store.createIndex('date', 'date', { unique: false });
          store.createIndex('department', 'department', { unique: false });
          store.createIndex('type', 'type', { unique: false });
          store.createIndex('createdAt', 'createdAt', { unique: false });
        }
      };
    });
  }

  /**
   * 生成UUID
   */
  generateId() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c == 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  /**
   * 添加记录
   * @param {Object} record - 会诊记录
   */
  async addRecord(record) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);

      const newRecord = {
        ...record,
        id: this.generateId(),
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const request = store.add(newRecord);

      request.onsuccess = () => {
        console.log('Record added successfully');
        resolve(newRecord);
      };

      request.onerror = () => {
        console.error('Error adding record:', request.error);
        reject(request.error);
      };
    });
  }

  /**
   * 更新记录
   * @param {string} id - 记录ID
   * @param {Object} updates - 更新内容
   */
  async updateRecord(id, updates) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const getRequest = store.get(id);

      getRequest.onsuccess = () => {
        const record = getRequest.result;
        if (!record) {
          reject(new Error('Record not found'));
          return;
        }

        const updatedRecord = {
          ...record,
          ...updates,
          updatedAt: new Date()
        };

        const putRequest = store.put(updatedRecord);

        putRequest.onsuccess = () => {
          console.log('Record updated successfully');
          resolve(updatedRecord);
        };

        putRequest.onerror = () => {
          console.error('Error updating record:', putRequest.error);
          reject(putRequest.error);
        };
      };

      getRequest.onerror = () => {
        reject(getRequest.error);
      };
    });
  }

  /**
   * 删除记录
   * @param {string} id - 记录ID
   */
  async deleteRecord(id) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.delete(id);

      request.onsuccess = () => {
        console.log('Record deleted successfully');
        resolve();
      };

      request.onerror = () => {
        console.error('Error deleting record:', request.error);
        reject(request.error);
      };
    });
  }

  /**
   * 获取所有记录
   */
  async getAllRecords() {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.getAll();

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  /**
   * 根据日期范围获取记录
   * @param {Date} startDate - 开始日期
   * @param {Date} endDate - 结束日期
   */
  async getRecordsByDateRange(startDate, endDate) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const index = store.index('date');
      const range = IDBKeyRange.bound(startDate, endDate);
      const request = index.getAll(range);

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  /**
   * 根据科室获取记录
   * @param {string} department - 科室名称
   */
  async getRecordsByDepartment(department) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const index = store.index('department');
      const request = index.getAll(department);

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onerror = () => {
        reject(request.error);
      };
    });
  }
}

export default new DatabaseService();
