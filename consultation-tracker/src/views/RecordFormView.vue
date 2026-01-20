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
        <h1 class="text-xl font-bold text-gray-900">
          {{ isEdit ? '编辑记录' : '新增记录' }}
        </h1>
      </div>
    </header>

    <!-- 表单内容 -->
    <main class="max-w-md mx-auto px-4 py-6">
      <form @submit.prevent="handleSubmit" class="space-y-6">
        <!-- 日期选择 -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            <svg class="w-5 h-5 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            会诊日期
          </label>
          <input
            v-model="form.date"
            type="date"
            class="input-field"
            required
          />
        </div>

        <!-- 科室选择 -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            <svg class="w-5 h-5 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            科室
          </label>
          <select
            v-model="form.department"
            class="input-field"
            required
          >
            <option value="">请选择科室</option>
            <option v-for="dept in departments" :key="dept" :value="dept">
              {{ dept }}
            </option>
          </select>
        </div>

        <!-- 患者编号 -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            <svg class="w-5 h-5 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            患者编号
          </label>
          <input
            v-model="form.patientId"
            type="text"
            class="input-field"
            placeholder="请输入患者编号"
            required
          />
        </div>

        <!-- 患者年龄 -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            <svg class="w-5 h-5 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            患者年龄
          </label>
          <input
            v-model.number="form.patientAge"
            type="number"
            min="0"
            max="120"
            class="input-field"
            placeholder="请输入年龄"
            required
          />
        </div>

        <!-- 会诊要点 -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            <svg class="w-5 h-5 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
            </svg>
            会诊要点
          </label>
          <textarea
            v-model="form.notes"
            rows="5"
            class="input-field"
            placeholder="请输入会诊要点..."
            required
          ></textarea>
        </div>

        <!-- 会诊类型 -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-3">
            <svg class="w-5 h-5 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            会诊类型
          </label>
          <div class="grid grid-cols-3 gap-3">
            <label
              v-for="type in typeOptions"
              :key="type.value"
              class="flex items-center justify-center p-3 border-2 rounded-lg cursor-pointer transition-colors"
              :class="form.type === type.value ? 'border-primary-600 bg-primary-50' : 'border-gray-300 hover:border-gray-400'"
            >
              <input
                type="radio"
                v-model="form.type"
                :value="type.value"
                class="sr-only"
              />
              <span class="text-sm font-medium" :class="form.type === type.value ? 'text-primary-600' : 'text-gray-700'">
                {{ type.label }}
              </span>
            </label>
          </div>
        </div>

        <!-- 错误提示 -->
        <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {{ error }}
        </div>

        <!-- 提交按钮 -->
        <div class="flex gap-3">
          <button
            type="button"
            @click="goBack"
            class="flex-1 btn-secondary"
          >
            取消
          </button>
          <button
            type="submit"
            :disabled="isSubmitting"
            class="flex-1 btn-primary"
            :class="isSubmitting ? 'opacity-50 cursor-not-allowed' : ''"
          >
            {{ isSubmitting ? '保存中...' : (isEdit ? '保存修改' : '保存记录') }}
          </button>
        </div>
      </form>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useRecordStore } from '../stores/records';
import { DEPARTMENTS } from '../utils/departments';
import { getToday } from '../utils/date';

const router = useRouter();
const route = useRoute();
const recordStore = useRecordStore();

const isEdit = computed(() => !!route.params.id);

const departments = DEPARTMENTS;

const typeOptions = [
  { value: 'normal', label: '普通会诊' },
  { value: 'multi', label: '多学科会诊' },
  { value: 'mdt', label: 'MDT' }
];

const form = ref({
  date: getToday(),
  department: '',
  patientId: '',
  patientAge: '',
  notes: '',
  type: 'normal'
});

const error = ref('');
const isSubmitting = ref(false);

async function loadRecord() {
  if (!isEdit.value) return;

  try {
    const recordId = route.params.id;
    const record = recordStore.records.find(r => r.id === recordId);

    if (record) {
      form.value = {
        date: new Date(record.date).toISOString().split('T')[0],
        department: record.department,
        patientId: record.patientId,
        patientAge: record.patientAge,
        notes: record.notes,
        type: record.type
      };
    }
  } catch (err) {
    error.value = '加载记录失败';
    console.error(err);
  }
}

async function handleSubmit() {
  error.value = '';
  isSubmitting.value = true;

  try {
    const recordData = {
      ...form.value,
      date: new Date(form.value.date)
    };

    if (isEdit.value) {
      await recordStore.updateRecord(route.params.id, recordData);
    } else {
      await recordStore.addRecord(recordData);
    }

    router.push('/records');
  } catch (err) {
    error.value = err.message || '保存失败，请重试';
    console.error(err);
  } finally {
    isSubmitting.value = false;
  }
}

function goBack() {
  router.push('/records');
}

onMounted(() => {
  loadRecord();
});
</script>
