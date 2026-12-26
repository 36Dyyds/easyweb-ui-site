var e=`<script setup lang="ts">
import { ref } from 'vue'
import { DatePicker, Label } from '@/components/ui'

// 日期禁用：只能选今天及以后
const dateLimited = ref<Date | undefined>(undefined)
const noPast = (d: Date) => d.getTime() < new Date(new Date().toDateString()).getTime()
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <div class="grid max-w-xs gap-2">
      <Label>日期选择</Label>
      <DatePicker v-model="dateLimited" :disabled-date="noPast" placeholder="选择日期" />
      <p class="text-xs text-muted-foreground">
        已选：{{ dateLimited ? \`\${dateLimited.getFullYear()}年\${dateLimited.getMonth() + 1}月\${dateLimited.getDate()}日\` : '未选择' }}
      </p>
    </div>
  </div>
</template>
`;export{e as default};