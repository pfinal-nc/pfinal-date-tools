<template>
  <div id="app" class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <UApp>
      <StructuredData />
      <NuxtPage />
    </UApp>
  </div>
</template>

<script setup lang="ts">
// 强制深色模式
const colorMode = useColorMode()
colorMode.preference = 'dark'

// 确保在客户端也强制设置为深色模式
onMounted(() => {
  // 强制设置深色模式
  colorMode.preference = 'dark'
  document.documentElement.classList.add('dark')
  
  // 监听颜色模式变化
  watch(() => colorMode.value, (newMode) => {
    if (newMode !== 'dark') {
      colorMode.preference = 'dark'
      document.documentElement.classList.add('dark')
    }
  })
})

// 全局 SEO 配置（标题模板；其余 meta 统一在 nuxt.config.ts 维护）
useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - 妙策` : '妙策 - 节日营销日历'
  }
})
</script>

<style>
/* 全局样式 */
html {
  font-family: 'Noto Sans SC', 'Inter', system-ui, sans-serif;
}

body {
  @apply antialiased;
}

/* 自定义滚动条 */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background-color: rgb(243 244 246);
}

.dark ::-webkit-scrollbar-track {
  background-color: rgb(31 41 55);
}

::-webkit-scrollbar-thumb {
  background-color: rgb(209 213 219);
  border-radius: 9999px;
}

.dark ::-webkit-scrollbar-thumb {
  background-color: rgb(75 85 99);
}

::-webkit-scrollbar-thumb:hover {
  background-color: rgb(156 163 175);
}

.dark ::-webkit-scrollbar-thumb:hover {
  background-color: rgb(107 114 128);
}

/* 动画效果 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
}

.slide-up-enter-from {
  transform: translateY(20px);
  opacity: 0;
}

.slide-up-leave-to {
  transform: translateY(-20px);
  opacity: 0;
}
</style>
