<template>
  <header class="header">
    <div class="header-container">
      <div class="logo">
        <img src="/icons/ai.svg" alt="AI Logo" class="logo-icon" />
        <h1 class="logo-text">多模态AI</h1>
      </div>
      
      <nav class="nav-menu">
        <router-link 
          v-for="item in navItems" 
          :key="item.path" 
          :to="item.path" 
          class="nav-item"
          :class="{ active: currentPath === item.path }"
        >
          <img :src="item.icon" :alt="item.name" class="nav-icon" />
          <span>{{ item.name }}</span>
        </router-link>
      </nav>
      
      <div class="user-menu">
        <el-dropdown trigger="click" @command="handleCommand">
          <div class="user-info">
            <img src="/icons/user.svg" alt="用户头像" class="user-avatar" />
            <span class="user-name">用户名</span>
            <el-icon><arrow-down /></el-icon>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile">个人资料</el-dropdown-item>
              <el-dropdown-item command="settings">设置</el-dropdown-item>
              <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ArrowDown } from '@element-plus/icons-vue';

const route = useRoute();
const router = useRouter();

const currentPath = computed(() => route.path);

const navItems = [
  { name: '聊天室', path: '/chat', icon: '/icons/message.svg' },
  { name: '笔记本', path: '/notebook', icon: '/icons/notebook.svg' },
  { name: 'AI画室', path: '/painting', icon: '/icons/brush.svg' }
];

const handleCommand = (command) => {
  switch (command) {
    case 'profile':
      // 处理个人资料
      break;
    case 'settings':
      // 处理设置
      break;
    case 'logout':
      // 处理退出登录
      router.push('/login');
      break;
  }
};
</script>

<style lang="scss" scoped>
.header {
  width: 100%;
  height: 64px;
  background-color: #FFFFFF;
  border-bottom: 1px solid #E5E7EB;
  box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.05);
}

.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 0 24px;
  max-width: 1440px;
  margin: 0 auto;
  position: relative;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  width: 32px;
  height: 32px;
}

.logo-text {
  font-size: 18px;
  font-weight: 600;
  color: #1F2937;
  margin: 0;
}

.nav-menu {
  display: flex;
  gap: 32px;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}

.nav-item {
  font-size: 14px;
  color: #6B7280;
  text-decoration: none;
  padding: 8px 0;
  border-bottom: 2px solid transparent;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    color: #FF7F50;
  }

  &.active {
    color: #FF7F50;
    border-bottom-color: #FF7F50;
  }
}

.nav-icon {
  width: 20px;
  height: 20px;
}

.user-menu {
  margin-left: auto;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #F3F4F6;
  }
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
  color: #1F2937;
}
</style>