<template>
  <div class="chat-input-container">
    <div class="input-wrapper">
      <el-input
        v-model="message"
        type="textarea"
        :rows="1"
        :autosize="{ minRows: 1, maxRows: 4 }"
        placeholder="请输入您的问题..."
        class="chat-input"
        resize="none"
        @keydown.enter.ctrl="sendMessage"
        @keydown.enter.meta="sendMessage"
      />
      <div class="input-actions">
        <el-tooltip content="上传文件" placement="top">
          <el-icon class="action-icon"><upload /></el-icon>
        </el-tooltip>
        <el-button
          type="primary"
          :icon="Promotion"
          circle
          :disabled="!message.trim()"
          @click="sendMessage"
        />
      </div>
    </div>
    <div class="input-tip">按 Ctrl/Cmd + Enter 发送</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useChatStore } from '@/stores/chatStore'
import { Upload, Promotion } from '@element-plus/icons-vue'

const message = ref('')
const chatStore = useChatStore()

const sendMessage = () => {
  if (message.value.trim()) {
    chatStore.sendMessage(message.value.trim())
    message.value = ''
  }
}
</script>

<style lang="scss" scoped>
.chat-input-container {
  width: 100%;
  background-color: #ffffff;
  // border-top: 1px solid #E5E7EB;
  // padding: 16px 24px;
  // box-shadow: 0px -1px 2px 0px rgba(0, 0, 0, 0.05);
  z-index: 10;
  position: relative;
}

.input-wrapper {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  max-width: 800px;
  margin: 0 auto;
}

.chat-input {
  flex: 1;

  :deep(.el-textarea__inner) {
    border-radius: 12px;
    border: 1px solid #e5e7eb;
    padding: 12px 16px;
    font-size: 14px;
    line-height: 1.5;

    &:focus {
      border-color: #ff7f50;
      box-shadow: 0 0 0 2px rgba(255, 127, 80, 0.2);
    }
  }
}

.input-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.action-icon {
  width: 20px;
  height: 20px;
  color: #6b7280;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: #ff7f50;
  }
}

.input-tip {
  text-align: center;
  font-size: 12px;
  color: #9ca3af;
  margin-top: 8px;
}
</style>
