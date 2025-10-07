<template>
  <aside class="sidebar" :class="{ collapsed: isCollapsed }">
    <div class="sidebar-header">
      <button class="new-chat-btn" @click="createNewChat">
        <el-icon><plus /></el-icon>
        <span v-show="!isCollapsed">新建对话</span>
      </button>
      <button class="toggle-btn" @click="toggleSidebar">
        <el-icon>
          <component :is="isCollapsed ? 'expand' : 'fold'" />
        </el-icon>
      </button>
    </div>

    <div class="chat-list">
      <div
        v-for="chat in chatList"
        :key="chat.id"
        class="chat-item"
        :class="{ active: currentChatId === chat.id }"
        @click="selectChat(chat.id)"
      >
        <div v-if="!editingChatId || editingChatId !== chat.id" class="chat-content">
          <el-icon><chat-dot-round /></el-icon>
          <span class="chat-title">{{ chat.title }}</span>
          <div class="chat-actions" v-show="!isCollapsed && currentChatId === chat.id">
            <el-icon class="action-icon" @click.stop="startEdit(chat)"><edit /></el-icon>
            <el-icon class="action-icon" @click.stop="downloadChat(chat)"><download /></el-icon>
            <el-icon class="action-icon" @click.stop="deleteChat(chat.id)"><delete /></el-icon>
          </div>
        </div>

        <div v-else class="chat-edit">
          <el-input
            v-model="editingTitle"
            size="small"
            @keyup.enter="saveEdit"
            @keyup.esc="cancelEdit"
            ref="editInputRef"
          />
          <div class="edit-actions">
            <el-icon class="action-icon" @click="saveEdit"><check /></el-icon>
            <el-icon class="action-icon" @click="cancelEdit"><close /></el-icon>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'
import { useLayoutStore } from '@/stores/appStore'
import {
  Plus,
  Fold,
  Expand,
  ChatDotRound,
  Edit,
  Download,
  Delete,
  Check,
  Close,
} from '@element-plus/icons-vue'

const layoutStore = useLayoutStore()
const isCollapsed = computed(() => layoutStore.isSidebarCollapsed)

const chatList = ref([
  { id: 1, title: '关于人工智能的讨论' },
  { id: 2, title: '最新技术趋势分析' },
  { id: 3, title: '多模态AI应用场景' },
])

const currentChatId = ref(1)
const editingChatId = ref(null)
const editingTitle = ref('')
const editInputRef = ref(null)

const toggleSidebar = () => {
  layoutStore.toggleSidebarCollapsed()
}

const createNewChat = () => {
  const newChat = {
    id: Date.now(),
    title: `新对话 ${chatList.value.length + 1}`,
  }
  chatList.value.unshift(newChat)
  currentChatId.value = newChat.id
}

const selectChat = (id) => {
  currentChatId.value = id
}

const startEdit = (chat) => {
  editingChatId.value = chat.id
  editingTitle.value = chat.title
  nextTick(() => {
    editInputRef.value?.focus()
  })
}

const saveEdit = () => {
  if (editingTitle.value.trim()) {
    const chat = chatList.value.find((c) => c.id === editingChatId.value)
    if (chat) {
      chat.title = editingTitle.value.trim()
    }
  }
  editingChatId.value = null
  editingTitle.value = ''
}

const cancelEdit = () => {
  editingChatId.value = null
  editingTitle.value = ''
}

const downloadChat = (chat) => {
  // 模拟下载聊天记录
  const data = JSON.stringify(chat, null, 2)
  const blob = new Blob([data], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${chat.title}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

const deleteChat = (id) => {
  const index = chatList.value.findIndex((c) => c.id === id)
  if (index !== -1) {
    chatList.value.splice(index, 1)
    if (currentChatId.value === id && chatList.value.length > 0) {
      currentChatId.value = chatList.value[0].id
    } else if (chatList.value.length === 0) {
      currentChatId.value = null
    }
  }
}
</script>

<style lang="scss" scoped>
.sidebar {
  width: 300px;
  height: 100%;
  background-color: #ffffff;
  border-right: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  transition: width 0.3s ease;
  overflow: hidden;

  &.collapsed {
    width: 60px;
  }
}

.sidebar-header {
  padding: 16px;
  display: flex;
  flex-direction: row;
  gap: 12px;
}

.new-chat-btn {
  width: 100%;
  height: 40px;
  background-color: #ff7f50;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #ff6b35;
  }
}

.toggle-btn {
  align-self: flex-end;
  width: 32px;
  height: 32px;
  background-color: transparent;
  border: none;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #6b7280;
  transition: all 0.2s ease;

  &:hover {
    background-color: #f3f4f6;
    color: #ff7f50;
  }
}

.chat-list {
  flex: 1;
  overflow-y: auto;
  padding: 0 8px;
}

.chat-item {
  height: 48px;
  border-radius: 8px;
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  padding: 0 12px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #f9fafb;
  }

  &.active {
    background-color: #fff2ed;
  }
}

.chat-content {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
}

.chat-title {
  flex: 1;
  font-size: 14px;
  color: #374151;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chat-actions {
  display: flex;
  gap: 8px;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.chat-item:hover .chat-actions {
  opacity: 1;
}

.action-icon {
  width: 16px;
  height: 16px;
  color: #9ca3af;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: #ff7f50;
  }
}

.chat-edit {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
}

.edit-actions {
  display: flex;
  gap: 4px;
}
</style>
