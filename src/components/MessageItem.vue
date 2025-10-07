<template>
  <div class="message-item" :class="{ 'user-message': isUser, 'ai-message': !isUser }">
    <div class="message-avatar">
      <img :src="avatar" :alt="isUser ? '用户' : 'AI'" />
    </div>
    <div class="message-content">
      <div class="message-header">
        <span class="message-sender">{{ sender }}</span>
        <span class="message-time">{{ time }}</span>
      </div>
      <div class="message-text">
        <slot>{{ content }}</slot>
      </div>
      <div v-if="!isUser" class="message-actions">
        <el-tooltip content="复制" placement="top">
          <el-icon class="action-icon" @click="copyContent"><document-copy /></el-icon>
        </el-tooltip>
        <el-tooltip content="朗读" placement="top">
          <el-icon class="action-icon" @click="speakContent"><microphone /></el-icon>
        </el-tooltip>
        <el-tooltip content="收藏" placement="top">
          <el-icon class="action-icon" @click="toggleFavorite">
            <star :class="{ 'is-favorite': isFavorite }" />
          </el-icon>
        </el-tooltip>
        <el-tooltip content="下载" placement="top">
          <el-icon class="action-icon" @click="downloadContent"><download /></el-icon>
        </el-tooltip>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { 
  DocumentCopy, 
  Microphone, 
  Star, 
  Download 
} from '@element-plus/icons-vue';

const props = defineProps({
  content: {
    type: String,
    default: ''
  },
  isUser: {
    type: Boolean,
    default: false
  },
  sender: {
    type: String,
    default: ''
  },
  time: {
    type: String,
    default: ''
  },
  avatar: {
    type: String,
    default: ''
  }
});

const isFavorite = ref(false);

const copyContent = () => {
  navigator.clipboard.writeText(props.content)
    .then(() => {
      // 可以添加复制成功的提示
    })
    .catch(err => {
      console.error('复制失败:', err);
    });
};

const speakContent = () => {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(props.content);
    speechSynthesis.speak(utterance);
  } else {
    console.error('浏览器不支持语音合成');
  }
};

const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value;
  // 可以添加收藏逻辑
};

const downloadContent = () => {
  const blob = new Blob([props.content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `message-${Date.now()}.txt`;
  
  // 确保document.body存在
  if (document.body) {
    document.body.appendChild(a);
    a.click();
    // 使用setTimeout确保点击事件完成后再移除元素
    setTimeout(() => {
      if (a.parentNode) {
        document.body.removeChild(a);
      }
      URL.revokeObjectURL(url);
    }, 100);
  } else {
    // 如果document.body不存在，直接打开URL
    window.open(url, '_blank');
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 100);
  }
};
</script>

<style lang="scss" scoped>
.message-item {
  display: flex;
  margin-bottom: 24px;
  animation: fadeIn 0.3s ease;
  width: 100%;
  position: relative;
  z-index: 1;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.message-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.message-content {
  flex: 1;
  margin-left: 12px;
  max-width: calc(100% - 52px);
  position: relative;
  z-index: 1;
}

.message-header {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.message-sender {
  font-size: 14px;
  font-weight: 600;
  color: #1F2937;
}

.message-time {
  font-size: 12px;
  color: #9CA3AF;
  margin-left: 8px;
}

.message-text {
  font-size: 14px;
  line-height: 1.6;
  color: #374151;
  background-color: #FFFFFF;
  padding: 12px 16px;
  border-radius: 12px;
  box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.05);
  position: relative;
  z-index: 1;
}

.message-actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
  margin-left: 4px;
  position: relative;
  z-index: 1;
}

.action-icon {
  width: 16px;
  height: 16px;
  color: #9CA3AF;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: #FF7F50;
  }
}

.is-favorite {
  color: #FF7F50;
}

.user-message {
  flex-direction: row-reverse;

  .message-content {
    margin-left: 0;
    margin-right: 12px;
  }

  .message-text {
    background-color: #FFF2ED;
    color: #1F2937;
  }

  .message-actions {
    justify-content: flex-end;
    margin-left: 0;
    margin-right: 4px;
  }
}
</style>