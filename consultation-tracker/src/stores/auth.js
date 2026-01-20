import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useAuthStore = defineStore('auth', () => {
  // 状态
  const isAuthenticated = ref(false);
  const username = ref('');
  const loginTime = ref(null);

  // 从 localStorage 恢复登录状态
  const savedAuth = localStorage.getItem('auth');
  if (savedAuth) {
    try {
      const authData = JSON.parse(savedAuth);
      isAuthenticated.value = authData.isAuthenticated;
      username.value = authData.username;
      loginTime.value = authData.loginTime;
    } catch (e) {
      console.error('恢复认证状态失败:', e);
    }
  }

  // 登录方法
  function login(inputUsername, password) {
    // 简单的认证逻辑 - 您可以自定义密码
    if (inputUsername === 'admin' && password === 'consultation2024') {
      isAuthenticated.value = true;
      username.value = inputUsername;
      loginTime.value = new Date().toISOString();

      // 保存到 localStorage
      localStorage.setItem('auth', JSON.stringify({
        isAuthenticated: true,
        username: inputUsername,
        loginTime: loginTime.value
      }));

      return { success: true, message: '登录成功' };
    }

    return { success: false, message: '用户名或密码错误' };
  }

  // 登出方法
  function logout() {
    isAuthenticated.value = false;
    username.value = '';
    loginTime.value = null;

    // 清除 localStorage
    localStorage.removeItem('auth');
  }

  // 检查会话是否过期（可选：24小时）
  function isSessionExpired() {
    if (!loginTime.value) return true;

    const loginDate = new Date(loginTime.value);
    const now = new Date();
    const diffHours = (now - loginDate) / (1000 * 60 * 60);

    return diffHours > 24; // 24小时过期
  }

  return {
    isAuthenticated,
    username,
    loginTime,
    login,
    logout,
    isSessionExpired
  };
});