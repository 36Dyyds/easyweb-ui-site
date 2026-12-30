var e=`<script setup lang="ts">
import { ref } from 'vue'
import { TagsInput } from '@/components/ui'

const tags = ref(['设计', '前端'])
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <!-- grid-cols-[minmax(0,1fr)]：grid 的 auto 轨道会被组件的固有尺寸贡献撑大（CSS 物理限制：
         grid 轨道 sizing 用 item 的 max-content 贡献，且 percent 宽度自举后锁定，组件层无法自愈），
         minmax(0,1fr) 把轨道 min 压到 0 使 chip 截断生效——消费方用 grid 布局装宽内容组件时同配方 -->
    <div class="grid grid-cols-[minmax(0,1fr)] max-w-sm gap-2">
      <TagsInput v-model="tags" placeholder="输入后回车" :max="5" />
      <p class="text-xs text-muted-foreground">当前标签：{{ tags.join('、') || '（空）' }}</p>
    </div>
  </div>
</template>
`;export{e as default};