var e=`<script setup lang="ts">
import { ref } from 'vue'
import { DatePicker, Label } from '@/components/ui'

const date = ref<Date | undefined>(undefined)
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <div class="grid max-w-xs gap-2">
      <Label>日期选择</Label>
      <DatePicker v-model="date" ariaLabel="选择日期" />
      <p class="text-xs text-muted-foreground">
        已选：{{ date ? \`\${date.getFullYear()}年\${date.getMonth() + 1}月\${date.getDate()}日\` : '未选择' }}
      </p>
    </div>
  </div>
</template>
`;export{e as default};