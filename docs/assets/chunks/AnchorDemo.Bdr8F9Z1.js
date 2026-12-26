var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Anchor } from '@/components/ui'

// 高亮变化回调
const active = ref('')
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <!-- 小屏纵向堆叠防横向溢出（质量排查第三轮 M6）：固定宽 Anchor(160px)+状态行(176px)+双 gap 在 375px 视口必溢出 -->
    <div class="flex flex-col gap-6 sm:flex-row sm:gap-8">
      <Anchor
        :items="[
          { title: '第一章 · 概述', href: '#anchor-a' },
          { title: '第二章 · 用法', href: '#anchor-b' },
          { title: '第三章 · 示例', href: '#anchor-c' },
        ]"
        @change="(href: string) => (active = href)"
      />
      <p class="w-44 shrink-0 text-xs text-muted-foreground">@change 当前：{{ active || '（无）' }}</p>
      <div class="min-w-0 flex-1 space-y-4 text-sm text-muted-foreground">
        <h3 id="anchor-a" class="scroll-mt-20 pt-2 font-semibold text-foreground">第一章 · 概述</h3>
        <p>锚点导航支持点击平滑滚动与滚动位置高亮，适用于长文档页与帮助中心。</p>
        <h3 id="anchor-b" class="scroll-mt-20 pt-2 font-semibold text-foreground">第二章 · 用法</h3>
        <p>items 的 href 为目标选择器（#id），点击后 scrollIntoView 平滑滚动。</p>
        <h3 id="anchor-c" class="scroll-mt-20 pt-2 font-semibold text-foreground">第三章 · 示例</h3>
        <p>本区块为第三个锚点目标，滚动到此区块时左侧导航会点亮对应项。</p>
      </div>
    </div>
  </div>
</template>
`;export{e as default};