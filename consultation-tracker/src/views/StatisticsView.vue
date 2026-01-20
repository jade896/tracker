<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 顶部标题栏 -->
    <header class="bg-white shadow-sm">
      <div class="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
        <h1 class="text-xl font-bold text-gray-900">统计报告</h1>
        <button
          @click="exportExcel"
          class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span class="text-sm">导出Excel</span>
        </button>
      </div>
    </header>

    <!-- 主要内容 -->
    <main class="max-w-md mx-auto px-4 py-6 space-y-6">
      <!-- 统计概览 -->
      <div class="grid grid-cols-2 gap-4">
        <div class="card p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div class="text-sm opacity-90">本周会诊</div>
          <div class="text-3xl font-bold mt-2">{{ weekStats.totalCount }}</div>
          <div class="text-xs mt-2 opacity-75">{{ formatWeekRange() }}</div>
        </div>

        <div class="card p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div class="text-sm opacity-90">本月会诊</div>
          <div class="text-3xl font-bold mt-2">{{ monthStats.totalCount }}</div>
          <div class="text-xs mt-2 opacity-75">{{ formatMonthRange() }}</div>
        </div>
      </div>

      <!-- 周统计 -->
      <div class="card p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold text-gray-900">本周统计</h2>
          <span class="text-sm text-gray-500">{{ formatWeekRange() }}</span>
        </div>

        <div class="space-y-4">
          <!-- 类型分布 -->
          <div>
            <h3 class="text-sm font-medium text-gray-700 mb-3">类型分布</h3>
            <div class="space-y-3">
              <div v-for="(count, type) in weekStats.typeStats" :key="type">
                <div class="flex items-center justify-between text-sm mb-1">
                  <span class="text-gray-600">{{ getTypeLabel(type) }}</span>
                  <span class="font-medium text-gray-900">{{ count }}次</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                  <div
                    class="h-2 rounded-full transition-all"
                    :class="getTypeBarClass(type)"
                    :style="{ width: `${getPercentage(weekStats.typeStats, count)}%` }"
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <!-- 类型分布图表 -->
          <div v-if="weekStats.totalCount > 0">
            <canvas ref="weekChartCanvas" width="300" height="200"></canvas>
          </div>
        </div>
      </div>

      <!-- 月统计 -->
      <div class="card p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold text-gray-900">本月统计</h2>
          <span class="text-sm text-gray-500">{{ formatMonthRange() }}</span>
        </div>

        <div class="space-y-4">
          <!-- 科室分布 -->
          <div>
            <h3 class="text-sm font-medium text-gray-700 mb-3">科室分布</h3>
            <div v-if="monthStats.departmentStats.length === 0" class="text-center py-8 text-gray-500">
              <svg class="w-12 h-12 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <p class="text-sm">暂无数据</p>
            </div>

            <div v-else class="space-y-3">
              <div
                v-for="(stat, index) in monthStats.departmentStats.slice(0, 5)"
                :key="stat.department"
                class="flex items-center justify-between"
              >
                <div class="flex items-center flex-1">
                  <div
                    class="w-2 h-2 rounded-full mr-3"
                    :style="{ backgroundColor: getDepartmentColor(index) }"
                  ></div>
                  <span class="text-sm text-gray-700">{{ stat.department }}</span>
                </div>
                <div class="text-sm font-medium text-gray-900">
                  {{ stat.count }}次
                </div>
              </div>
            </div>
          </div>

          <!-- 科室分布饼图 -->
          <div v-if="monthStats.departmentStats.length > 0">
            <canvas ref="monthChartCanvas" width="300" height="200"></canvas>
          </div>
        </div>
      </div>

      <!-- 成长总结 -->
      <div class="card p-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">成长总结</h2>
        <div class="bg-primary-50 border-l-4 border-primary-500 p-4 rounded">
          <p class="text-sm text-gray-700">
            {{ monthStats.growthSummary }}
          </p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRecordStore } from '../stores/records';
import { calculateStatistics, prepareChartData } from '../services/statistics';
import { exportToExcel } from '../services/export';
import { getWeekRange, getMonthRange } from '../services/statistics';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

const recordStore = useRecordStore();
const weekChartCanvas = ref(null);
const monthChartCanvas = ref(null);
let weekChart = null;
let monthChart = null;

const weekStats = computed(() => {
  return calculateStatistics(recordStore.records, 'week');
});

const monthStats = computed(() => {
  return calculateStatistics(recordStore.records, 'month');
});

function getTypeLabel(type) {
  const labels = {
    normal: '普通会诊',
    multi: '多学科会诊',
    mdt: 'MDT'
  };
  return labels[type] || type;
}

function getTypeBarClass(type) {
  const classes = {
    normal: 'bg-blue-500',
    multi: 'bg-purple-500',
    mdt: 'bg-green-500'
  };
  return classes[type] || 'bg-gray-500';
}

function getPercentage(stats, count) {
  const total = Object.values(stats).reduce((sum, val) => sum + val, 0);
  return total === 0 ? 0 : Math.round((count / total) * 100);
}

function getDepartmentColor(index) {
  const colors = [
    'rgba(14, 165, 233, 0.8)',
    'rgba(99, 102, 241, 0.8)',
    'rgba(168, 85, 247, 0.8)',
    'rgba(236, 72, 153, 0.8)',
    'rgba(251, 146, 60, 0.8)',
    'rgba(34, 197, 94, 0.8)',
    'rgba(239, 68, 68, 0.8)'
  ];
  return colors[index % colors.length];
}

function formatWeekRange() {
  const { start, end } = getWeekRange();
  return `${start.getMonth() + 1}/${start.getDate()} - ${end.getMonth() + 1}/${end.getDate()}`;
}

function formatMonthRange() {
  const { start, end } = getMonthRange();
  return `${start.getFullYear()}年${start.getMonth() + 1}月`;
}

function createWeekChart() {
  if (weekChart) {
    weekChart.destroy();
  }

  if (!weekChartCanvas.value || weekStats.value.totalCount === 0) {
    return;
  }

  const { typeChartData } = prepareChartData(weekStats.value);

  weekChart = new Chart(weekChartCanvas.value, {
    type: 'bar',
    data: typeChartData,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 1
          }
        }
      }
    }
  });
}

function createMonthChart() {
  if (monthChart) {
    monthChart.destroy();
  }

  if (!monthChartCanvas.value || monthStats.value.departmentStats.length === 0) {
    return;
  }

  const { departmentChartData } = prepareChartData(monthStats.value);

  monthChart = new Chart(monthChartCanvas.value, {
    type: 'pie',
    data: departmentChartData,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            boxWidth: 12,
            font: {
              size: 10
            }
          }
        }
      }
    }
  });
}

function exportExcel() {
  try {
    exportToExcel(recordStore.records);
    alert('导出成功！');
  } catch (error) {
    console.error('Export failed:', error);
    alert('导出失败，请重试');
  }
}

watch([weekStats, monthStats], () => {
  setTimeout(() => {
    createWeekChart();
    createMonthChart();
  }, 100);
});

onMounted(async () => {
  await recordStore.initDatabase();

  setTimeout(() => {
    createWeekChart();
    createMonthChart();
  }, 100);
});
</script>

<style scoped>
canvas {
  max-height: 200px;
}
</style>
