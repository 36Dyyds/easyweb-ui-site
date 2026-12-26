var e=`<script setup lang="ts">
import { CircleCheck, GitBranch, Rocket } from '@lucide/vue'
import { Timeline } from '@/components/ui'

// 横向时间线 + 自定义图标节点
const hTimeline = [
  { title: '提交申请', time: '09:00', icon: GitBranch, tone: 'primary' as const },
  { title: '审核中', time: '10:30', icon: Rocket },
  { title: '已完成', time: '12:00', icon: CircleCheck, tone: 'success' as const, description: '全部通过' },
]
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <p class="mb-3 text-xs text-muted-foreground">横向时间线（自定义图标节点）：</p>
    <Timeline orientation="horizontal" :items="hTimeline" />
  </div>
</template>
`;export{e as default};