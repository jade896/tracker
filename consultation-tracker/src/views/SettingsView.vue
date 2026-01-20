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
        <h1 class="text-xl font-bold text-gray-900">设置</h1>
      </div>
    </header>

    <!-- 主要内容 -->
    <main class="max-w-md mx-auto px-4 py-6 space-y-6">
      <!-- 数据管理 -->
      <div class="card p-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">数据管理</h2>

        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <div class="text-sm font-medium text-gray-900">导出数据</div>
              <div class="text-xs text-gray-500">将所有记录导出为Excel文件</div>
            </div>
            <button
              @click="exportData"
              class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm"
            >
              导出
            </button>
          </div>

          <div class="border-t border-gray-200 pt-4">
            <div class="flex items-center justify-between">
              <div>
                <div class="text-sm font-medium text-gray-900">清除所有数据</div>
                <div class="text-xs text-red-600">此操作不可撤销，请谨慎操作</div>
              </div>
              <button
                @click="confirmClearData"
                class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
              >
                清除
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 应用信息 -->
      <div class="card p-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">应用信息</h2>

        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-sm text-gray-600">应用版本</span>
            <span class="text-sm font-medium text-gray-900">v1.0.0</span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-sm text-gray-600">数据存储</span>
            <span class="text-sm font-medium text-gray-900">本地存储</span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-sm text-gray-600">记录总数</span>
            <span class="text-sm font-medium text-gray-900">{{ recordStore.records.length }}</span>
          </div>
        </div>
      </div>

      <!-- 帮助与反馈 -->
      <div class="card p-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">帮助与反馈</h2>

        <div class="space-y-3">
          <button
            @click="showInstructions = true"
            class="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div class="flex items-center">
              <svg class="w-5 h-5 mr-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span class="text-sm font-medium text-gray-900">使用说明</span>
            </div>
            <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button
            @click="contactDeveloper"
            class="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div class="flex items-center">
              <svg class="w-5 h-5 mr-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span class="text-sm font-medium text-gray-900">联系开发者</span>
            </div>
            <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <!-- 关于 -->
      <div class="card p-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">关于</h2>
        <p class="text-sm text-gray-600 leading-relaxed">
          会诊记录工具是一款专为临床药师设计的移动端应用，帮助药师高效记录会诊信息，自动生成统计报告，提升工作效率。
        </p>
      </div>
    </main>

    <!-- 使用说明对话框 -->
    <div
      v-if="showInstructions"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="showInstructions = false"
    >
      <div class="bg-white rounded-lg p-6 max-w-sm w-full max-h-[80vh] overflow-y-auto">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">使用说明</h3>

        <div class="space-y-4 text-sm text-gray-700">
          <div>
            <h4 class="font-medium text-gray-900 mb-2">如何新增记录？</h4>
            <p>点击首页的"新增会诊记录"按钮或底部导航的"记录"，然后选择"新增记录"。</p>
          </div>

          <div>
            <h4 class="font-medium text-gray-900 mb-2">如何编辑记录？</h4>
            <p>在记录列表中点击"编辑"按钮，即可修改记录信息。</p>
          </div>

          <div>
            <h4 class="font-medium text-gray-900 mb-2">如何查看统计报告？</h4>
            <p>点击底部导航的"统计"按钮，即可查看本周和本月的统计报告。</p>
          </div>

          <div>
            <h4 class="font-medium text-gray-900 mb-2">如何导出数据？</h4>
            <p>在统计页面点击"导出Excel"按钮，或在设置页面点击"导出数据"。</p>
          </div>

          <div>
            <h4 class="font-medium text-gray-900 mb-2">数据存储在哪里？</h4>
            <p>所有数据都安全存储在您的设备本地，不会上传到任何服务器。</p>
          </div>
        </div>

        <button
          @click="showInstructions = false"
          class="w-full mt-6 btn-primary"
        >
          知道了
        </button>
      </div>
    </div>

    <!-- 清除数据确认对话框 -->
    <div
      v-if="showClearDialog"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="cancelClearData"
    >
      <div class="bg-white rounded-lg p-6 max-w-sm w-full">
        <h3 class="text-lg font-semibold text-gray-900 mb-2">确认清除</h3>
        <p class="text-sm text-gray-600 mb-6">
          此操作将删除所有记录，且无法恢复。建议先导出数据备份。
        </p>
        <div class="flex gap-3">
          <button
            @click="cancelClearData"
            class="flex-1 btn-secondary"
          >
            取消
          </button>
          <button
            @click="clearData"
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
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useRecordStore } from '../stores/records';
import { exportToExcel } from '../services/export';

const router = useRouter();
const recordStore = useRecordStore();

const showInstructions = ref(false);
const showClearDialog = ref(false);

function goBack() {
  router.push('/');
}

function exportData() {
  try {
    exportToExcel(recordStore.records);
    alert('导出成功！');
  } catch (error) {
    console.error('Export failed:', error);
    alert('导出失败，请重试');
  }
}

function confirmClearData() {
  showClearDialog.value = true;
}

function cancelClearData() {
  showClearDialog.value = false;
}

async function clearData() {
  try {
    // 删除所有记录
    for (const record of recordStore.records) {
      await recordStore.deleteRecord(record.id);
    }
    alert('数据清除成功！');
    cancelClearData();
  } catch (error) {
    console.error('Clear data failed:', error);
    alert('清除失败，请重试');
  }
}

function contactDeveloper() {
  alert('感谢您的反馈！\n\n如有问题，请联系开发团队。\n邮箱: developer@example.com');
}
</script>
