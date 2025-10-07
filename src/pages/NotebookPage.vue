<template>
  <div class="notebook-page">
    <div class="notebook-container">
      <div class="notebook-placeholder">
        <img src="/icons/notebook.svg" alt="笔记本" class="placeholder-icon" />
        <h2 class="placeholder-title">笔记本功能</h2>
        <p class="placeholder-text">笔记本功能开发中，敬请期待...</p>
        <div class="placeholder-features">
          <div class="feature-item">
            <el-icon><document /></el-icon>
            <span>笔记管理</span>
          </div>
          <div class="feature-item">
            <el-icon><folder /></el-icon>
            <span>分类整理</span>
          </div>
          <div class="feature-item">
            <el-icon><search /></el-icon>
            <span>快速检索</span>
          </div>
          <div class="feature-item">
            <el-icon><share /></el-icon>
            <span>分享协作</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Document, Folder, Search, Share } from '@element-plus/icons-vue';
</script>

<style lang="scss" scoped>
.notebook-page {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #F9FAFB;
}

.notebook-container {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.notebook-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  max-width: 600px;
  padding: 48px;
  background-color: #FFFFFF;
  border-radius: 16px;
  box-shadow: 0px 4px 12px 0px rgba(0, 0, 0, 0.05);
}

.placeholder-icon {
  width: 80px;
  height: 80px;
  margin-bottom: 24px;
  opacity: 0.8;
}

.placeholder-title {
  font-size: 24px;
  font-weight: 600;
  color: #1F2937;
  margin: 0 0 16px 0;
}

.placeholder-text {
  font-size: 16px;
  color: #6B7280;
  margin: 0 0 32px 0;
  line-height: 1.6;
}

.placeholder-features {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  width: 100%;
}

.feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px;
  border-radius: 12px;
  background-color: #F9FAFB;
  transition: all 0.2s ease;

  &:hover {
    background-color: #F3F4F6;
    transform: translateY(-2px);
  }

  .el-icon {
    font-size: 24px;
    color: #FF7F50;
  }

  span {
    font-size: 14px;
    font-weight: 500;
    color: #374151;
  }
}
</style>