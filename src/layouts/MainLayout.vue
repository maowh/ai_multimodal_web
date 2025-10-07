<template>
  <div class="main-layout">
    <Header />
    <div class="main-container">
      <Sidebar />
      <main class="main-content">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import Header from '@/components/Header.vue'
import Sidebar from '@/components/Sidebar.vue'
</script>

<style lang="scss" scoped>
.main-layout {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f9fafb;
}

.main-container {
  flex: 1;
  display: flex;
  width: 100%;
  height: calc(100vh - 64px); /* 减去头部高度 */
}

.main-content {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
  transition: margin-left 0.3s ease;

  /* 为聊天室页面的底部输入框留出空间 */
  &:has(.chat-with-input-page) {
    padding-bottom: 0px;
  }
}
</style>
