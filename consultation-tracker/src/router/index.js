import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import HomeView from '../views/HomeView.vue';
import RecordsView from '../views/RecordsView.vue';
import RecordFormView from '../views/RecordFormView.vue';
import StatisticsView from '../views/StatisticsView.vue';
import SettingsView from '../views/SettingsView.vue';
import LoginView from '../views/LoginView.vue';

const routes = [
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { title: '登录', requiresAuth: false }
  },
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: '首页', requiresAuth: true }
  },
  {
    path: '/records',
    name: 'records',
    component: RecordsView,
    meta: { title: '记录列表', requiresAuth: true }
  },
  {
    path: '/record/new',
    name: 'record-new',
    component: RecordFormView,
    meta: { title: '新增记录', requiresAuth: true }
  },
  {
    path: '/record/:id',
    name: 'record-edit',
    component: RecordFormView,
    meta: { title: '编辑记录', requiresAuth: true }
  },
  {
    path: '/statistics',
    name: 'statistics',
    component: StatisticsView,
    meta: { title: '统计报告', requiresAuth: true }
  },
  {
    path: '/settings',
    name: 'settings',
    component: SettingsView,
    meta: { title: '设置', requiresAuth: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// 路由守卫 - 认证检查
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  // 设置页面标题
  document.title = `${to.meta.title || '会诊记录'} - 会诊记录工具`;

  // 检查是否需要认证
  if (to.meta.requiresAuth) {
    // 如果未登录，跳转到登录页
    if (!authStore.isAuthenticated || authStore.isSessionExpired()) {
      authStore.logout();
      next('/login');
      return;
    }
  } else {
    // 如果已登录，访问登录页时重定向到首页
    if (to.name === 'login' && authStore.isAuthenticated && !authStore.isSessionExpired()) {
      next('/');
      return;
    }
  }

  next();
});

export default router;