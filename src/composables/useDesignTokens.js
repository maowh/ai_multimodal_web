import { ref, computed } from 'vue';
import { theme } from '@/assets/designTokens';

export function useDesignTokens() {
  // 颜色令牌
  const colors = computed(() => theme.colors);
  
  // 字体令牌
  const typography = computed(() => theme.typography);
  
  // 间距令牌
  const spacing = computed(() => theme.spacing);
  
  // 圆角令牌
  const borderRadius = computed(() => theme.borderRadius);
  
  // 阴影令牌
  const shadows = computed(() => theme.shadows);
  
  // 主题类名
  const themeClasses = computed(() => ({
    'bg-transparent': colors.value.transparent === 'rgba(0, 0, 0, 0)',
    'bg-background': colors.value.background === '#F9FAFB',
    'bg-primary': colors.value.primary === '#FF7F50',
    'bg-white': colors.value.white === '#FFFFFF',
    'text-primary': colors.value.textPrimary === '#000000',
    'text-secondary': colors.value.textSecondary === '#6B7280',
    'border-color': colors.value.border === '#E5E7EB',
  }));
  
  return {
    colors,
    typography,
    spacing,
    borderRadius,
    shadows,
    themeClasses,
  };
}