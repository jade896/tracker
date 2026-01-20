<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 顶部标题栏 -->
    <header class="bg-white shadow-sm">
      <div class="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
        <h1 class="text-xl font-bold text-gray-900">会诊记录</h1>
        <div class="flex gap-2">
          <router-link
            to="/record/new"
            class="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            title="新增记录"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
          </router-link>
          <router-link
            to="/statistics"
            class="p-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            title="统计报告"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </router-link>
        </div>
      </div>
    </header>

    <!-- 主要内容 -->
    <main class="max-w-md mx-auto px-4 py-6">
      <!-- 筛选器 -->
      <div class="card p-4 mb-6">
        <div class="flex gap-3">
          <select
            v-model="selectedDepartment"
            class="flex-1 input-field text-sm"
          >
            <option value="">所有科室</option>
            <option v-for="dept in departments" :key="dept" :value="dept">
              {{ dept }}
            </option>
          </select>

          <input
            v-model="searchQuery"
            type="text"
            placeholder="搜索患者编号或要点"
            class="flex-1 input-field text-sm"
          />
        </div>
      </div>

      <!-- 记录列表 -->
      <div v-if="filteredRecords.length === 0" class="card p-8 text-center">
        <svg class="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p class="text-gray-500 text-lg font-medium">暂无记录</p>
        <p class="text-gray-400 text-sm mt-2">
          {{ searchQuery || selectedDepartment ? '没有找到匹配的记录' : '开始记录您的第一次会诊' }}
        </p>
        <router-link
          to="/record/new"
          class="inline-block mt-4 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          新增记录
        </router-link>
      </div>

      <div v-else class="space-y-3">
        <div
          v-for="record in filteredRecords"
          :key="record.id"
          class="card p-4 hover:shadow-md transition-shadow"
        >
          <!-- 记录头部信息 -->
          <div class="flex items-start justify-between mb-3">
            <div class="flex-1">
              <div class="flex items-center gap-2 mb-1">
                <span class="text-sm font-medium text-gray-900">{{ record.department }}</span>
                <span
                  class="px-2 py-1 text-xs rounded-full"
                  :class="getTypeBadgeClass(record.type)"
                >
                  {{ getTypeLabel(record.type) }}
                </span>
              </div>
              <div class="text-xs text-gray-500">
                {{ formatDateTime(record.date) }}
              </div>
            </div>
          </div>

          <!-- 患者信息 -->
          <div class="bg-gray-50 rounded-lg p-3 mb-3">
            <div class="text-sm text-gray-700">
              <span class="font-medium">患者编号:</span> {{ record.patientId }}
            </div>
            <div class="text-sm text-gray-700 mt-1">
              <span class="font-medium">患者年龄:</span> {{ record.patientAge }}岁
            </div>
          </div>

          <!-- 会诊要点 -->
          <div class="text-sm text-gray-700 mb-3 line-clamp-3">
            {{ record.notes }}
          </div>

          <!-- 操作按钮 -->
          <div class="flex gap-2">
            <button
              @click="editRecord(record.id)"
              class="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              <span class="text-sm font-medium">编辑</span>
            </button>
            <button
              @click="confirmDelete(record.id)"
              class="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              <span class="text-sm font-medium">删除</span>
            </button>
          </div>
        </div>
      </div>
    </main>

    <!-- 删除确认对话框 -->
    <div
      v-if="showDeleteDialog"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="cancelDelete"
    >
      <div class="bg-white rounded-lg p-6 max-w-sm w-full">
        <h3 class="text-lg font-semibold text-gray-900 mb-2">确认删除</h3>
        <p class="text-sm text-gray-600 mb-6">
          此操作无法撤销，确定要删除这条记录吗？
        </p>
        <div class="flex gap-3">
          <button
            @click="cancelDelete"
            class="flex-1 btn-secondary"
          >
            取消
          </button>
          <button
            @click="deleteRecord"
            class="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors"
          >
            删除
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useRecordStore } from '../stores/records';
import { DEPARTMENTS } from '../utils/departments';

const router = useRouter();
const recordStore = useRecordStore();

const departments = DEPARTMENTS;
const selectedDepartment = ref('');
const searchQuery = ref('');
const showDeleteDialog = ref(false);
const recordToDelete = ref(null);

const filteredRecords = computed(() => {
  let records = recordStore.sortedRecords;

  if (selectedDepartment.value) {
    records = records.filter(r => r.department === selectedDepartment.value);
  }

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    records = records.filter(r =>
      r.patientId.toLowerCase().includes(query) ||
      r.notes.toLowerCase().includes(query)
    );
  }

  return records;
});

function getTypeLabel(type) {
  const labels = {
    normal: '普通会诊',
    multi: '多学科会诊',
    mdt: 'MDT'
  };
  return labels[type] || type;
}

function getTypeBadgeClass(type) {
  const classes = {
    normal: 'bg-blue-100 text-blue-700',
    multi: 'bg-purple-100 text-purple-700',
    mdt: 'bg-green-100 text-green-700'
  };
  return classes[type] || 'bg-gray-100 text-gray-700';
}

function formatDateTime(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const weekday = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()];

  return `${month}/${day} (周${weekday}) ${hours}:${minutes}`;
}

function editRecord(id) {
  router.push(`/record/${id}`);
}

function confirmDelete(id) {
  recordToDelete.value = id;
  showDeleteDialog.value = true;
}

function cancelDelete() {
  recordToDelete.value = null;
  showDeleteDialog.value = false;
}

async function deleteRecord() {
  if (recordToDelete.value) {
    try {
      await recordStore.deleteRecord(recordToDelete.value);
      cancelDelete();
    } catch (error) {
      console.error('Failed to delete record:', error);
      alert('删除失败，请重试');
    }
  }
}

onMounted(async () => {
  await recordStore.initDatabase();
});
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
