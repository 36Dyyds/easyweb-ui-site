var e=`<script setup lang="ts">
import { ref } from 'vue'
import { TimePicker, Label } from '@/components/ui'

const time = ref<string | undefined>(undefined)
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <div class="grid max-w-xs gap-2">
      <Label>时间选择（步进 5 分钟）</Label>
      <TimePicker v-model="time" :minute-step="5" placeholder="选择时间" />
      <p class="text-xs text-muted-foreground">已选：{{ time ?? '未选择' }}</p>
    </div>
  </div>
</template>
`;export{e as default};