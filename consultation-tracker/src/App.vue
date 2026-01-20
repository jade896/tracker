<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <router-view />
    
    <!-- 显示已登录用户的登出按钮 -->
    <div v-if="showLogoutButton" class="fixed top-4 right-4 z-50">
      <button
        @click="handleLogout"
        class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 transition-colors"
        title="登出"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        <span class="text-sm">登出</span>
      </button>
    </div>

    <!-- 底部导航栏 -->
    <nav v-if="showBottomNav" class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 safe-area-bottom">
      <div class="flex justify-around items-center max-w-md mx-auto">
        <router-link
          to="/"
          class="flex flex-col items-center py-1 px-3"
          :class="isActive('/') ? 'text-primary-600' : 'text-gray-600'"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span class="text-xs mt-1">首页</span>
        </router-link>

        <router-link
          to="/records"
          class="flex flex-col items-center py-1 px-3"
          :class="isActive('/records') ? 'text-primary-600' : 'text-gray-600'"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span class="text-xs mt-1">记录</span>
        </router-link>

        <router-link
          to="/statistics"
          class="flex flex-col items-center py-1 px-3"
          :class="isActive('/statistics') ? 'text-primary-600' : 'text-gray-600'"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <span class="text-xs mt-1">统计</span>
        </router-link>

        <router-link
          to="/settings"
          class="flex flex-col items-center py-1 px-3"
          :class="isActive('/settings') ? 'text-primary-600' : 'text-gray-600'"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span class="text-xs mt-1">设置</span>
        </router-link>
      </div>
    </nav>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();

const isActive = (path) => {
  return route.path === path;
};

// 是否显示底部导航栏
const showBottomNav = computed(() => {
  return route.path !== '/login';
});

// 是否显示登出按钮
const showLogoutButton = computed(() => {
  return route.path !== '/login' && authStore.isAuthenticated;
});

// 处理登出
const handleLogout = () => {
  if (confirm('确定要登出吗？')) {
    authStore.logout();
    router.push('/login');
  }
};
</script>

<style>
/* 确保底部导航栏不被内容遮挡 */
#app {
  padding-bottom: 80px;
}

/* iOS安全区域支持 */
.safe-area-bottom {
  padding-bottom: env(safe-area-inset-bottom, 8px);
}

/* 自定义主色调 */
.bg-primary-600 {
  background-color: #4f46e5;
}

.text-primary-600 {
  color: #4f46e5;
}
</style>
