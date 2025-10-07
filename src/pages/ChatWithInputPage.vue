<template>
  <div class="chat-with-input-page">
    <div class="chat-content">
      <ChatPage />
    </div>
    <div class="chat-input-wrapper">
      <ChatInput />
    </div>
  </div>
</template>

<script setup>
import ChatPage from './ChatPage.vue'
import ChatInput from '@/components/ChatInput.vue'
</script>

<style lang="scss" scoped>
.chat-with-input-page {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  background-color: #f9fafb;
}

.chat-content {
  flex: 1;
  overflow-y: auto;
  position: relative;
  z-index: 1;
}

.chat-input-wrapper {
  width: 100%;
  background-color: #ffffff;
  border-top: 1px solid #e5e7eb;
  padding: 16px 24px;
  box-shadow: 0px -1px 2px 0px rgba(0, 0, 0, 0.05);
  z-index: 10;
  position: relative;
}
</style>
