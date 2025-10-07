<template>
  <div class="painting-page">
    <div class="painting-container">
      <div class="painting-placeholder">
        <img src="/icons/brush.svg" alt="AI画室" class="placeholder-icon" />
        <h2 class="placeholder-title">AI画室功能</h2>
        <p class="placeholder-text">AI画室功能开发中，敬请期待...</p>
        <div class="placeholder-features">
          <div class="feature-item">
            <el-icon><brush /></el-icon>
            <span>文本生成图像</span>
          </div>
          <div class="feature-item">
            <el-icon><picture /></el-icon>
            <span>图像编辑</span>
          </div>
          <div class="feature-item">
            <el-icon><magic-stick /></el-icon>
            <span>风格迁移</span>
          </div>
          <div class="feature-item">
            <el-icon><crop /></el-icon>
            <span>智能裁剪</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Brush, Picture, MagicStick, Crop } from '@element-plus/icons-vue';
</script>

<style lang="scss" scoped>
.painting-page {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #F9FAFB;
}

.painting-container {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.painting-placeholder {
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