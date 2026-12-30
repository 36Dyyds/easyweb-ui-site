var e=`<script setup lang="ts">
import { Timeline } from '@/components/ui'

const timelineItems = [
  { title: '需求评审通过', time: '12-01 10:20', tone: 'primary' as const },
  { title: '设计稿定稿', time: '12-02 16:00' },
  { title: '联调完成', description: '接口联调与视觉走查', time: '12-04 18:30', tone: 'success' as const },
  { title: '回归发现问题', description: '暗色模式下对比度不足', time: '12-05 09:00', tone: 'warning' as const },
]
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Timeline :items="timelineItems" />
  </div>
</template>
`;export{e as default};