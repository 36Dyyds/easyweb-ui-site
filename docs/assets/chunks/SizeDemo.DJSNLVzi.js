var e=`<script setup lang="ts">
import { Mail } from '@lucide/vue'
import { Button } from '@/components/ui'
<\/script>

<template>
  <div class="flex flex-wrap items-center gap-3 rounded-xl border border-border p-6">
    <Button size="sm">小号</Button>
    <Button>默认</Button>
    <Button size="lg">大号</Button>
    <!-- 纯图标按钮无文字，必须自带 aria-label（可访问性基线） -->
    <Button size="icon" aria-label="发送邮件"><Mail /></Button>
  </div>
</template>
`;export{e as default};