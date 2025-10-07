<script setup>
// 应用根组件，使用router-view展示路由匹配的组件
import MainLayout from '@/layouts/MainLayout.vue';
import { useDesignTokens } from '@/composables/useDesignTokens';

const { colors } = useDesignTokens();
</script>

<template>
  <div id="app" class="app">
    <MainLayout>
      <router-view />
    </MainLayout>
  </div>
</template>

<style lang="scss">
/* 全局样式 */
@use '@/assets/mixins.scss' as *;
@use '@/assets/common.scss';

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: v-bind('colors.background');
  color: v-bind('colors.textPrimary');
}

#app {
  height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
