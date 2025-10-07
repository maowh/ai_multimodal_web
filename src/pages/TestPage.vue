<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { useDesignTokens } from '@/composables/useDesignTokens'
import { 
  downloadFile, 
  downloadText, 
  copyToClipboard 
} from '@/utils/fileUtil'
import { 
  formatDate, 
  formatDateTime, 
  formatTimeAgo 
} from '@/utils/dateUtil'
import { 
  setCookie, 
  getCookie, 
  deleteCookie 
} from '@/utils/cookieUtil'

const { colors, typography, spacing } = useDesignTokens()

// 文件工具测试数据
const fileTestContent = ref('这是一个测试文件内容，用于测试下载功能。')
const fileTestFileName = ref('测试文件.txt')

// 日期工具测试数据
const dateTestDate = ref(new Date())
const dateTestFormat = ref('YYYY-MM-DD')
const dateTestResult = ref('')

// Cookie工具测试数据
const cookieTestKey = ref('testCookie')
const cookieTestValue = ref('测试Cookie值')
const cookieTestResult = ref('')

// 主题变量测试
const themeColors = [
  { name: '主色', value: 'primary' },
  { name: '成功色', value: 'success' },
  { name: '警告色', value: 'warning' },
  { name: '危险色', value: 'danger' },
  { name: '信息色', value: 'info' }
]

// 测试文件下载功能
const testDownloadFile = () => {
  try {
    const blob = new Blob([fileTestContent.value], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    downloadFile(url, fileTestFileName.value)
    URL.revokeObjectURL(url)
    ElMessage.success('文件下载测试成功')
  } catch (error) {
    ElMessage.error('文件下载测试失败: ' + error.message)
  }
}

// 测试文本下载功能
const testDownloadText = () => {
  try {
    downloadText(fileTestContent.value, fileTestFileName.value)
    ElMessage.success('文本下载测试成功')
  } catch (error) {
    ElMessage.error('文本下载测试失败: ' + error.message)
  }
}

// 测试复制到剪贴板功能
const testCopyToClipboard = () => {
  try {
    copyToClipboard(fileTestContent.value)
    ElMessage.success('复制到剪贴板测试成功')
  } catch (error) {
    ElMessage.error('复制到剪贴板测试失败: ' + error.message)
  }
}

// 测试日期格式化功能
const testFormatDate = () => {
  try {
    dateTestResult.value = formatDate(dateTestDate.value, dateTestFormat.value)
    ElMessage.success('日期格式化测试成功')
  } catch (error) {
    ElMessage.error('日期格式化测试失败: ' + error.message)
  }
}

// 测试日期时间格式化功能
const testFormatDateTime = () => {
  try {
    dateTestResult.value = formatDateTime(dateTestDate.value)
    ElMessage.success('日期时间格式化测试成功')
  } catch (error) {
    ElMessage.error('日期时间格式化测试失败: ' + error.message)
  }
}

// 测试相对时间格式化功能
const testFormatTimeAgo = () => {
  try {
    dateTestResult.value = formatTimeAgo(dateTestDate.value)
    ElMessage.success('相对时间格式化测试成功')
  } catch (error) {
    ElMessage.error('相对时间格式化测试失败: ' + error.message)
  }
}

// 测试设置Cookie功能
const testSetCookie = () => {
  try {
    setCookie(cookieTestKey.value, cookieTestValue.value, 1)
    ElMessage.success('设置Cookie测试成功')
  } catch (error) {
    ElMessage.error('设置Cookie测试失败: ' + error.message)
  }
}

// 测试获取Cookie功能
const testGetCookie = () => {
  try {
    cookieTestResult.value = getCookie(cookieTestKey.value)
    if (cookieTestResult.value) {
      ElMessage.success('获取Cookie测试成功')
    } else {
      ElMessage.warning('未找到指定的Cookie')
    }
  } catch (error) {
    ElMessage.error('获取Cookie测试失败: ' + error.message)
  }
}

// 测试删除Cookie功能
const testDeleteCookie = () => {
  try {
    deleteCookie(cookieTestKey.value)
    ElMessage.success('删除Cookie测试成功')
  } catch (error) {
    ElMessage.error('删除Cookie测试失败: ' + error.message)
  }
}
</script>

<template>
  <div class="test-page">
    <div class="test-container">
      <h1 class="test-title">全局SCSS样式与工具函数测试</h1>
      
      <!-- 主题变量测试 -->
      <div class="test-section">
        <h2 class="test-section-title">主题变量测试</h2>
        <div class="theme-colors">
          <div 
            v-for="color in themeColors" 
            :key="color.value"
            class="theme-color-item"
          >
            <div 
              class="theme-color-box"
              :style="{ backgroundColor: colors[color.value] }"
            ></div>
            <div class="theme-color-info">
              <div class="theme-color-name">{{ color.name }}</div>
              <div class="theme-color-value">{{ colors[color.value] }}</div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 重置样式测试 -->
      <div class="test-section">
        <h2 class="test-section-title">重置样式测试</h2>
        <div class="reset-styles">
          <ul class="test-list">
            <li>列表项 1</li>
            <li>列表项 2</li>
            <li>列表项 3</li>
          </ul>
          <a href="#" class="test-link">测试链接</a>
          <input type="text" class="test-input" placeholder="测试输入框" />
        </div>
      </div>
      
      <!-- 滚动条样式测试 -->
      <div class="test-section">
        <h2 class="test-section-title">滚动条样式测试</h2>
        <div class="scrollbar-test">
          <div class="scrollbar-content">
            <p v-for="i in 20" :key="i">这是滚动条测试内容 {{ i }}</p>
          </div>
        </div>
      </div>
      
      <!-- Element UI按钮样式测试 -->
      <div class="test-section">
        <h2 class="test-section-title">Element UI按钮样式测试</h2>
        <div class="button-test">
          <el-button type="primary">主要按钮</el-button>
          <el-button type="success">成功按钮</el-button>
          <el-button type="warning">警告按钮</el-button>
          <el-button type="danger">危险按钮</el-button>
          <el-button type="info">信息按钮</el-button>
        </div>
      </div>
      
      <!-- 表格基础样式测试 -->
      <div class="test-section">
        <h2 class="test-section-title">表格基础样式测试</h2>
        <div class="table-test">
          <table class="test-table">
            <thead>
              <tr>
                <th>表头 1</th>
                <th>表头 2</th>
                <th>表头 3</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>数据 1-1</td>
                <td>数据 1-2</td>
                <td>数据 1-3</td>
              </tr>
              <tr>
                <td>数据 2-1</td>
                <td>数据 2-2</td>
                <td>数据 2-3</td>
              </tr>
              <tr>
                <td>数据 3-1</td>
                <td>数据 3-2</td>
                <td>数据 3-3</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      <!-- 文件工具测试 -->
      <div class="test-section">
        <h2 class="test-section-title">文件工具测试</h2>
        <div class="file-test">
          <div class="test-form-group">
            <label class="test-label">文件内容</label>
            <textarea 
              v-model="fileTestContent" 
              class="test-textarea"
              rows="4"
            ></textarea>
          </div>
          
          <div class="test-form-group">
            <label class="test-label">文件名</label>
            <input 
              v-model="fileTestFileName" 
              type="text" 
              class="test-input"
            />
          </div>
          
          <div class="test-actions">
            <el-button type="primary" @click="testDownloadFile">测试文件下载</el-button>
            <el-button type="success" @click="testDownloadText">测试文本下载</el-button>
            <el-button type="warning" @click="testCopyToClipboard">测试复制到剪贴板</el-button>
          </div>
        </div>
      </div>
      
      <!-- 日期工具测试 -->
      <div class="test-section">
        <h2 class="test-section-title">日期工具测试</h2>
        <div class="date-test">
          <div class="test-form-group">
            <label class="test-label">测试日期</label>
            <input 
              v-model="dateTestDate" 
              type="datetime-local" 
              class="test-input"
            />
          </div>
          
          <div class="test-form-group">
            <label class="test-label">格式</label>
            <input 
              v-model="dateTestFormat" 
              type="text" 
              class="test-input"
              placeholder="例如: YYYY-MM-DD"
            />
          </div>
          
          <div class="test-form-group" v-if="dateTestResult">
            <label class="test-label">结果</label>
            <div class="test-result">{{ dateTestResult }}</div>
          </div>
          
          <div class="test-actions">
            <el-button type="primary" @click="testFormatDate">测试日期格式化</el-button>
            <el-button type="success" @click="testFormatDateTime">测试日期时间格式化</el-button>
            <el-button type="warning" @click="testFormatTimeAgo">测试相对时间格式化</el-button>
          </div>
        </div>
      </div>
      
      <!-- Cookie工具测试 -->
      <div class="test-section">
        <h2 class="test-section-title">Cookie工具测试</h2>
        <div class="cookie-test">
          <div class="test-form-group">
            <label class="test-label">Cookie键</label>
            <input 
              v-model="cookieTestKey" 
              type="text" 
              class="test-input"
            />
          </div>
          
          <div class="test-form-group">
            <label class="test-label">Cookie值</label>
            <input 
              v-model="cookieTestValue" 
              type="text" 
              class="test-input"
            />
          </div>
          
          <div class="test-form-group" v-if="cookieTestResult">
            <label class="test-label">结果</label>
            <div class="test-result">{{ cookieTestResult }}</div>
          </div>
          
          <div class="test-actions">
            <el-button type="primary" @click="testSetCookie">测试设置Cookie</el-button>
            <el-button type="success" @click="testGetCookie">测试获取Cookie</el-button>
            <el-button type="danger" @click="testDeleteCookie">测试删除Cookie</el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/mixins.scss' as *;
@use '@/assets/common.scss';

.test-page {
  padding: 2rem;
  background-color: v-bind('colors.background');
  color: v-bind('colors.textPrimary');
  min-height: calc(100vh - 64px); /* 减去header高度 */
}

.test-container {
  max-width: 1200px;
  margin: 0 auto;
}

.test-title {
  margin-bottom: 2rem;
  font-size: 2rem;
  font-weight: 600;
  color: v-bind('colors.textPrimary');
  text-align: center;
}

.test-section {
  margin-bottom: 2rem;
  padding: 1.5rem;
  background-color: v-bind('colors.cardBackground');
  border-radius: 0.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.test-section-title {
  margin-bottom: 1rem;
  font-size: 1.25rem;
  font-weight: 600;
  color: v-bind('colors.textPrimary');
  border-bottom: 1px solid v-bind('colors.border');
  padding-bottom: 0.5rem;
}

/* 主题颜色测试 */
.theme-colors {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.theme-color-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.theme-color-box {
  width: 2rem;
  height: 2rem;
  border-radius: 0.25rem;
  border: 1px solid v-bind('colors.border');
}

.theme-color-info {
  display: flex;
  flex-direction: column;
}

.theme-color-name {
  font-weight: 500;
  color: v-bind('colors.textPrimary');
}

.theme-color-value {
  font-size: 0.875rem;
  color: v-bind('colors.textSecondary');
}

/* 重置样式测试 */
.reset-styles {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.test-list {
  list-style-type: disc;
  padding-left: 1.5rem;
  margin: 0;
}

.test-link {
  color: v-bind('colors.primary');
  text-decoration: none;
  
  &:hover {
    text-decoration: underline;
  }
}

.test-input {
  padding: 0.5rem;
  border: 1px solid v-bind('colors.border');
  border-radius: 0.25rem;
  background-color: v-bind('colors.background');
  color: v-bind('colors.textPrimary');
  
  &:focus {
    outline: none;
    border-color: v-bind('colors.primary');
  }
}

/* 滚动条样式测试 */
.scrollbar-test {
  height: 200px;
  overflow: auto;
  border: 1px solid v-bind('colors.border');
  border-radius: 0.25rem;
}

.scrollbar-content {
  padding: 1rem;
}

/* 按钮样式测试 */
.button-test {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

/* 表格样式测试 */
.table-test {
  overflow-x: auto;
}

.test-table {
  width: 100%;
  border-collapse: collapse;
  
  th, td {
    padding: 0.75rem;
    text-align: left;
    border-bottom: 1px solid v-bind('colors.border');
  }
  
  th {
    font-weight: 600;
    background-color: v-bind('colors.secondaryBackground');
    color: v-bind('colors.textPrimary');
  }
  
  td {
    color: v-bind('colors.textPrimary');
  }
  
  tr:hover {
    background-color: v-bind('colors.hover');
  }
}

/* 文件工具测试 */
.file-test,
.date-test,
.cookie-test {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.test-form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.test-label {
  font-weight: 500;
  color: v-bind('colors.textPrimary');
}

.test-textarea {
  padding: 0.5rem;
  border: 1px solid v-bind('colors.border');
  border-radius: 0.25rem;
  background-color: v-bind('colors.background');
  color: v-bind('colors.textPrimary');
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: v-bind('colors.primary');
  }
}

.test-result {
  padding: 0.5rem;
  background-color: v-bind('colors.secondaryBackground');
  border-radius: 0.25rem;
  color: v-bind('colors.textPrimary');
  word-break: break-all;
}

.test-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
</style>