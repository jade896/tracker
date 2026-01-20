<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 顶部标题栏 -->
    <header class="bg-white shadow-sm">
      <div class="max-w-md mx-auto px-4 py-4 flex items-center">
        <button
          @click="goBack"
          class="mr-4 text-gray-600 hover:text-gray-900"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 class="text-xl font-bold text-gray-900">科室管理</h1>
      </div>
    </header>

    <!-- 主要内容 -->
    <main class="max-w-md mx-auto px-4 py-6">
      <!-- 新增科室表单 -->
      <div class="card p-6 mb-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">添加新科室</h2>

        <form @submit.prevent="handleAdd">
          <div class="flex gap-3">
            <input
              v-model="newDepartment"
              type="text"
              placeholder="输入科室名称"
              class="flex-1 input-field"
              maxlength="20"
            />
            <button
              type="submit"
              :disabled="!newDepartment.trim() || isSubmitting"
              class="px-6 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ isSubmitting ? '添加中...' : '添加' }}
            </button>
          </div>
        </form>

        <p class="text-xs text-gray-500 mt-2">
          支持添加自定义科室，最多20个字符
        </p>
      </div>

      <!-- 错误提示 -->
      <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
        {{ error }}
      </div>

      <!-- 成功提示 -->
      <div v-if="successMessage" class="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
        {{ successMessage }}
      </div>

      <!-- 默认科室 -->
      <div class="card p-6 mb-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">
          默认科室
          <span class="text-sm font-normal text-gray-500">({{ defaultDepartments.length }}个)</span>
        </h2>

        <div class="flex flex-wrap gap-2">
          <div
            v-for="dept in defaultDepartments"
            :key="dept"
            class="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm"
          >
            {{ dept }}
          </div>
        </div>
      </div>

      <!-- 自定义科室 -->
      <div class="card p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold text-gray-900">
            自定义科室
            <span class="text-sm font-normal text-gray-500">({{ customDepartments.length }}个)</span>
          </h2>
          <button
            v-if="customDepartments.length > 0"
            @click="confirmClearAll"
            class="text-sm text-red-600 hover:text-red-700"
          >
            清除全部
          </button>
        </div>

        <div v-if="customDepartments.length === 0" class="text-center py-8 text-gray-500">
          <svg class="w-12 h-12 mx-auto mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <p class="text-sm">暂无自定义科室</p>
          <p class="text-xs text-gray-400 mt-1">添加您的第一个自定义科室</p>
        </div>

        <div v-else class="space-y-2">
          <div
            v-for="dept in customDepartments"
            :key="dept"
            class="flex items-center justify-between p-3 bg-primary-50 rounded-lg"
          >
            <span class="text-gray-900">{{ dept }}</span>
            <button
              @click="confirmDelete(dept)"
              class="p-2 text-red-600 hover:text-red-700 hover:bg-red-100 rounded-lg transition-colors"
              title="删除科室"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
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
          确定要删除科室「{{ departmentToDelete }}」吗？
          <br>
          <span class="text-red-600 text-xs mt-2 block">删除后，已使用该科室的记录不会受影响</span>
        </p>
        <div class="flex gap-3">
          <button
            @click="cancelDelete"
            class="flex-1 btn-secondary"
          >
            取消
          </button>
          <button
            @click="deleteDepartment"
            class="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors"
          >
            删除
          </button>
        </div>
      </div>
    </div>

    <!-- 清除全部确认对话框 -->
    <div
      v-if="showClearAllDialog"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="cancelClearAll"
    >
      <div class="bg-white rounded-lg p-6 max-w-sm w-full">
        <h3 class="text-lg font-semibold text-gray-900 mb-2">确认清除</h3>
        <p class="text-sm text-gray-600 mb-6">
          确定要清除所有自定义科室吗？
          <br>
          <span class="text-red-600 text-xs mt-2 block">此操作不可撤销，已使用该科室的记录不会受影响</span>
        </p>
        <div class="flex gap-3">
          <button
            @click="cancelClearAll"
            class="flex-1 btn-secondary"
          >
            取消
          </button>
          <button
            @click="clearAllDepartments"
            class="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors"
          >
            确认清除
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { getDepartmentOptions, addDepartment, deleteDepartment, getCustomDepartments } from '../services/departmentService';
import { DEPARTMENTS } from '../utils/departments';

const router = useRouter();

const newDepartment = ref('');
const isSubmitting = ref(false);
const error = ref('');
const successMessage = ref('');

const showDeleteDialog = ref(false);
const departmentToDelete = ref('');

const showClearAllDialog = ref(false);

const defaultDepartments = DEPARTMENTS;
const customDepartments = ref([]);

const departmentOptions = computed(() => {
  return getDepartmentOptions();
});

async function loadCustomDepartments() {
  customDepartments.value = getCustomDepartments();
}

async function handleAdd() {
  if (!newDepartment.value.trim()) {
    error.value = '请输入科室名称';
    return;
  }

  isSubmitting.value = true;
  error.value = '';
  successMessage.value = '';

  try {
    await addDepartment(newDepartment.value);
    successMessage.value = '添加成功！';
    newDepartment.value = '';
    await loadCustomDepartments();

    // 3秒后清除成功消息
    setTimeout(() => {
      successMessage.value = '';
    }, 3000);
  } catch (err) {
    error.value = err.message || '添加失败';
  } finally {
    isSubmitting.value = false;
  }
}

function confirmDelete(deptName) {
  departmentToDelete.value = deptName;
  showDeleteDialog.value = true;
}

function cancelDelete() {
  departmentToDelete.value = '';
  showDeleteDialog.value = false;
}

async function deleteDepartment() {
  if (!departmentToDelete.value) return;

  try {
    await deleteDepartment(departmentToDelete.value);
    successMessage.value = '删除成功！';
    await loadCustomDepartments();
    cancelDelete();

    // 3秒后清除成功消息
    setTimeout(() => {
      successMessage.value = '';
    }, 3000);
  } catch (err) {
    error.value = err.message || '删除失败';
  }
}

function confirmClearAll() {
  showClearAllDialog.value = true;
}

function cancelClearAll() {
  showClearAllDialog.value = false;
}

async function clearAllDepartments() {
  try {
    // 清除所有自定义科室
    localStorage.removeItem('custom_departments');
    successMessage.value = '清除成功！';
    await loadCustomDepartments();
    cancelClearAll();

    // 3秒后清除成功消息
    setTimeout(() => {
      successMessage.value = '';
    }, 3000);
  } catch (err) {
    error.value = err.message || '清除失败';
  }
}

function goBack() {
  router.push('/settings');
}

onMounted(() => {
  loadCustomDepartments();
});
</script>
