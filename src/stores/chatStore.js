import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useChatStore = defineStore('chat', () => {
  // 状态
  const messages = ref([
    {
      id: 1,
      content: '你好！我是多模态AI助手，有什么可以帮助你的吗？',
      isUser: false,
      sender: 'AI助手',
      time: '10:00',
      avatar: '/icons/ai.svg'
    },
    {
      id: 2,
      content: '我想了解一下多模态AI的应用场景',
      isUser: true,
      sender: '用户',
      time: '10:02',
      avatar: '/icons/user.svg'
    },
    {
      id: 3,
      content: '多模态AI是指能够处理和理解多种类型数据（如文本、图像、音频、视频等）的人工智能系统。它的应用场景非常广泛，包括：\n\n1. **智能客服**：结合文本和语音理解，提供更自然的交互体验\n2. **内容创作**：根据文本描述生成图像，或根据图像生成文本描述\n3. **医疗诊断**：结合医学影像和病历文本，提供更准确的诊断建议\n4. **教育培训**：结合文本、图像和视频，提供个性化的学习体验\n5. **智能家居**：理解语音指令并结合视觉信息，执行更复杂的任务\n\n这些只是冰山一角，多模态AI正在改变我们与技术和信息交互的方式。',
      isUser: false,
      sender: 'AI助手',
      time: '10:05',
      avatar: '/icons/ai.svg'
    }
  ]);
  
  const isLoading = ref(false);

  // 操作
  const addMessage = (message) => {
    messages.value.push({
      id: Date.now(),
      ...message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  };

  const addUserMessage = (content) => {
    addMessage({
      content,
      isUser: true,
      sender: '用户',
      avatar: '/icons/user.svg'
    });
  };

  const addAIMessage = (content) => {
    addMessage({
      content,
      isUser: false,
      sender: 'AI助手',
      avatar: '/icons/ai.svg'
    });
  };

  const sendMessage = async (content) => {
    if (!content.trim()) return;
    
    // 添加用户消息
    addUserMessage(content);
    
    // 设置加载状态
    isLoading.value = true;
    
    try {
      // 模拟AI回复
      setTimeout(() => {
        addAIMessage('我正在处理您的问题，请稍候...');
        isLoading.value = false;
      }, 1000);
    } catch (error) {
      console.error('发送消息失败:', error);
      isLoading.value = false;
    }
  };

  const clearMessages = () => {
    messages.value = [];
  };

  return {
    // 状态
    messages,
    isLoading,
    
    // 操作
    addMessage,
    addUserMessage,
    addAIMessage,
    sendMessage,
    clearMessages
  };
});