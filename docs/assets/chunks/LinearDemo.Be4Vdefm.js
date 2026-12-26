var e=`<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Progress } from '@/components/ui'

// 基线截图稳定态：URL 带 ?stable=1 时跳过自动动画（SSR 环境下跳过读取 location）
const stable = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('stable')

const progress = ref(66)

onMounted(() => {
  if (stable) {
    progress.value = 92
    return
  }
  // 循环动画（66 → 92 后回到 66）：瀑布流布局下页面首次布局变慢，
  // 固定时长的单次动画会让“持续增长”类测试的时序窗口不可靠，循环模式随时可验证动画在动
  const t = setInterval(() => {
    progress.value = progress.value >= 92 ? 66 : Math.min(progress.value + 4, 92)
  }, 300)
  onBeforeUnmount(() => clearInterval(t))
})
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Progress v-model="progress" />
    <p class="mt-2 text-xs text-muted-foreground">线性进度（66 → 92 循环动画，便于观察数值变化）</p>
  </div>
</template>
`;export{e as default};