<template>
  <div class="test-view">
    <h1>全局SCSS样式测试页面</h1>
    
    <!-- 1. 测试variables.scss：主题变量 -->
    <section class="section">
      <h2>1. 主题变量测试</h2>
      <div class="color-boxes">
        <div class="color-box primary">主色 (#f97316)</div>
        <div class="color-box success">成功色</div>
        <div class="color-box warning">警告色</div>
        <div class="color-box danger">危险色</div>
        <div class="color-box info">信息色</div>
      </div>
    </section>

    <!-- 2. 测试reset.scss：重置样式 -->
    <section class="section">
      <h2>2. 重置样式测试</h2>
      <div class="reset-test">
        <ul>
          <li>列表项1 - 应该没有默认列表样式</li>
          <li>列表项2 - 应该没有默认列表样式</li>
          <li>列表项3 - 应该没有默认列表样式</li>
        </ul>
        <a href="#">链接测试 - 应该没有默认下划线</a>
        <input type="text" placeholder="输入框测试" value="测试输入框样式">
      </div>
    </section>

    <!-- 3. 测试滚动条样式 -->
    <section class="section">
      <h2>3. 滚动条样式测试</h2>
      <div class="scroll-container">
        <p>这是一段测试滚动条样式的文本内容。</p>
        <p>继续添加更多内容来测试滚动条样式。</p>
        <p>继续添加更多内容来测试滚动条样式。</p>
        <p>继续添加更多内容来测试滚动条样式。</p>
        <p>继续添加更多内容来测试滚动条样式。</p>
        <p>继续添加更多内容来测试滚动条样式。</p>
        <p>继续添加更多内容来测试滚动条样式。</p>
        <p>继续添加更多内容来测试滚动条样式。</p>
        <p>继续添加更多内容来测试滚动条样式。</p>
        <p>继续添加更多内容来测试滚动条样式。</p>
        <p>继续添加更多内容来测试滚动条样式。</p>
        <p>继续添加更多内容来测试滚动条样式。</p>
        <p>继续添加更多内容来测试滚动条样式。</p>
        <p>继续添加更多内容来测试滚动条样式。</p>
        <p>继续添加更多内容来测试滚动条样式。</p>
      </div>
    </section>

    <!-- 4. 测试Element UI按钮样式覆盖 -->
    <section class="section">
      <h2>4. Element UI按钮样式测试</h2>
      <div class="button-group">
        <el-button type="primary">Primary按钮 (应使用主色)</el-button>
        <el-button type="success">Success按钮</el-button>
        <el-button type="warning">Warning按钮</el-button>
        <el-button type="danger">Danger按钮</el-button>
        <el-button type="info">Info按钮</el-button>
      </div>
    </section>

    <!-- 5. 测试表格基础样式 -->
    <section class="section">
      <h2>5. 表格基础样式测试</h2>
      <table class="test-table">
        <thead>
          <tr>
            <th>序号</th>
            <th>姓名</th>
            <th>年龄</th>
            <th>职位</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>张三</td>
            <td>28</td>
            <td>前端开发</td>
          </tr>
          <tr>
            <td>2</td>
            <td>李四</td>
            <td>32</td>
            <td>后端开发</td>
          </tr>
          <tr>
            <td>3</td>
            <td>王五</td>
            <td>45</td>
            <td>产品经理</td>
          </tr>
          <tr>
            <td>4</td>
            <td>赵六</td>
            <td>36</td>
            <td>设计师</td>
          </tr>
        </tbody>
      </table>
    </section>

    <!-- 图片自适应测试 -->
    <section class="section">
      <h2>6. 图片自适应测试</h2>
      <div class="image-container">
        <img src="/vite.svg" alt="Vite Logo">
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElButton } from 'element-plus'
</script>

<style scoped>
.test-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.section {
  margin-bottom: 40px;
  padding: 20px;
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

h1 {
  text-align: center;
  margin-bottom: 40px;
  color: #333;
}

h2 {
  margin-bottom: 20px;
  color: #333;
  font-size: 20px;
  border-bottom: 2px solid #f97316;
  padding-bottom: 10px;
}

/* 颜色测试 */
.color-boxes {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.color-box {
  width: 120px;
  height: 80px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 500;
}

.color-box.primary {
  background-color: #f97316;
}

.color-box.success {
  background-color: #67c23a;
}

.color-box.warning {
  background-color: #e6a23c;
}

.color-box.danger {
  background-color: #f56c6c;
}

.color-box.info {
  background-color: #909399;
}

/* 重置样式测试 */
.reset-test {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.reset-test a {
  display: inline-block;
  margin-top: 10px;
  margin-bottom: 10px;
}

.reset-test input {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  width: 200px;
}

/* 滚动条测试 */
.scroll-container {
  height: 200px;
  overflow-y: auto;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background-color: #f9f9f9;
}

.scroll-container p {
  margin-bottom: 15px;
  line-height: 1.6;
}

/* 按钮组 */
.button-group {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.button-group .el-button {
  margin-bottom: 10px;
}

/* 表格容器 */
.test-table {
  width: 100%;
}

/* 图片容器 */
.image-container {
  width: 300px;
  border: 1px solid #ddd;
  padding: 10px;
  border-radius: 4px;
}
</style>