<template>
  <div class="min-h-screen">
    <!-- 顶部标题栏 -->
    <header class="bg-white shadow-sm">
      <div class="max-w-md mx-auto px-4 py-4">
        <h1 class="text-2xl font-bold text-gray-900">会诊记录工具</h1>
        <p class="text-sm text-gray-600 mt-1">临床药师专业助手</p>
      </div>
    </header>

    <!-- 主要内容 -->
    <main class="max-w-md mx-auto px-4 py-6">
      <!-- 今日统计卡片 -->
      <div class="card p-6 mb-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">今日概览</h2>

        <div class="grid grid-cols-2 gap-4">
          <div class="bg-primary-50 rounded-lg p-4">
            <div class="text-3xl font-bold text-primary-600">{{ todayCount }}</div>
            <div class="text-sm text-gray-600 mt-1">今日会诊</div>
          </div>

          <div class="bg-purple-50 rounded-lg p-4">
            <div class="text-3xl font-bold text-purple-600">{{ weekCount }}</div>
            <div class="text-sm text-gray-600 mt-1">本周会诊</div>
          </div>
        </div>
      </div>

      <!-- 快速操作 -->
      <div class="card p-6 mb-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">快速操作</h2>

        <div class="space-y-3">
          <router-link
            to="/record/new"
            class="flex items-center justify-between p-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <div class="flex items-center">
              <svg class="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
              <span class="font-medium">新增会诊记录</span>
            </div>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </router-link>

          <router-link
            to="/records"
            class="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div class="flex items-center">
              <svg class="w-6 h-6 mr-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span class="font-medium text-gray-900">查看记录列表</span>
            </div>
            <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </router-link>

          <router-link
            to="/statistics"
            class="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div class="flex items-center">
              <svg class="w-6 h-6 mr-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span class="font-medium text-gray-900">统计报告</span>
            </div>
            <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </router-link>
        </div>
      </div>

      <!-- 最近记录 -->
      <div class="card p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold text-gray-900">最近记录</h2>
          <router-link to="/records" class="text-sm text-primary-600 hover:text-primary-700">
            查看全部
          </router-link>
        </div>

        <div v-if="recentRecords.length === 0" class="text-center py-8 text-gray-500">
          <svg class="w-12 h-12 mx-auto mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p>暂无记录</p>
          <p class="text-sm mt-1">开始记录您的第一次会诊</p>
        </div>

        <div v-else class="space-y-3">
          <div
            v-for="record in recentRecords"
            :key="record.id"
            class="border-l-4 border-primary-500 pl-4 py-2"
          >
            <div class="flex items-center justify-between">
              <div class="text-sm font-medium text-gray-900">{{ record.department }}</div>
              <div class="text-xs text-gray-500">{{ formatDate(record.date) }}</div>
            </div>
            <div class="text-sm text-gray-600 mt-1">
              患者: {{ record.patientId }} ({{ record.patientAge }}岁) | {{ getTypeLabel(record.type) }}
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useRecordStore } from '../stores/records';
import { formatDate, getWeekday } from '../utils/date';

const recordStore = useRecordStore();

const todayCount = computed(() => recordStore.todayRecords.length);
const weekCount = computed(() => recordStore.weekCount);
const recentRecords = computed(() => {
  return recordStore.sortedRecords.slice(0, 5);
});

function getTypeLabel(type) {
  const labels = {
    normal: '普通会诊',
    multi: '多学科会诊',
    mdt: 'MDT'
  };
  return labels[type] || type;
}

onMounted(async () => {
  await recordStore.initDatabase();
});
</script>
