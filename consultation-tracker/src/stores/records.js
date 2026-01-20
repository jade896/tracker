import { defineStore } from 'pinia';
import databaseService from '../services/database';

export const useRecordStore = defineStore('records', {
  state: () => ({
    records: [],
    isLoading: false,
    error: null
  }),

  getters: {
    // 按日期排序的记录
    sortedRecords: (state) => {
      return [...state.records].sort((a, b) => {
        return new Date(b.date) - new Date(a.date);
      });
    },

    // 获取今日记录
    todayRecords: (state) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);

      return state.records.filter(record => {
        const recordDate = new Date(record.date);
        return recordDate >= today && recordDate < tomorrow;
      });
    },

    // 获取本周记录数
    weekCount: (state) => {
      const { start, end } = getWeekRange();
      return state.records.filter(record => {
        const recordDate = new Date(record.date);
        return recordDate >= start && recordDate <= end;
      }).length;
    },

    // 获取本月记录数
    monthCount: (state) => {
      const { start, end } = getMonthRange();
      return state.records.filter(record => {
        const recordDate = new Date(record.date);
        return recordDate >= start && recordDate <= end;
      }).length;
    }
  },

  actions: {
    // 初始化数据库
    async initDatabase() {
      try {
        this.isLoading = true;
        await databaseService.init();
        await this.loadRecords();
      } catch (error) {
        console.error('Failed to initialize database:', error);
        this.error = error.message;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },

    // 加载所有记录
    async loadRecords() {
      try {
        this.isLoading = true;
        this.records = await databaseService.getAllRecords();
      } catch (error) {
        console.error('Failed to load records:', error);
        this.error = error.message;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },

    // 添加记录
    async addRecord(recordData) {
      try {
        this.isLoading = true;
        const newRecord = await databaseService.addRecord(recordData);
        this.records.push(newRecord);
        return newRecord;
      } catch (error) {
        console.error('Failed to add record:', error);
        this.error = error.message;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },

    // 更新记录
    async updateRecord(id, updates) {
      try {
        this.isLoading = true;
        const updatedRecord = await databaseService.updateRecord(id, updates);
        const index = this.records.findIndex(r => r.id === id);
        if (index !== -1) {
          this.records[index] = updatedRecord;
        }
        return updatedRecord;
      } catch (error) {
        console.error('Failed to update record:', error);
        this.error = error.message;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },

    // 删除记录
    async deleteRecord(id) {
      try {
        this.isLoading = true;
        await databaseService.deleteRecord(id);
        this.records = this.records.filter(r => r.id !== id);
      } catch (error) {
        console.error('Failed to delete record:', error);
        this.error = error.message;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },

    // 根据日期范围获取记录
    async getRecordsByDateRange(start, end) {
      try {
        this.isLoading = true;
        return await databaseService.getRecordsByDateRange(start, end);
      } catch (error) {
        console.error('Failed to get records by date range:', error);
        this.error = error.message;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },

    // 根据科室获取记录
    async getRecordsByDepartment(department) {
      try {
        this.isLoading = true;
        return await databaseService.getRecordsByDepartment(department);
      } catch (error) {
        console.error('Failed to get records by department:', error);
        this.error = error.message;
        throw error;
      } finally {
        this.isLoading = false;
      }
    }
  }
});

// 获取本周范围
function getWeekRange(date = new Date()) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const start = new Date(d.setDate(diff));
  start.setHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  end.setHours(23, 59, 59, 999);

  return { start, end };
}

// 获取本月范围
function getMonthRange(date = new Date()) {
  const start = new Date(date.getFullYear(), date.getMonth(), 1);
  start.setHours(0, 0, 0, 0);

  const end = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  end.setHours(23, 59, 59, 999);

  return { start, end };
}
