var e=`<script setup lang="ts">
import { ref } from 'vue'
import { DatePicker, Label } from '@/components/ui'

const datetime = ref<Date | undefined>(undefined)
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <div class="grid max-w-xs gap-2">
      <Label>日期时间</Label>
      <DatePicker v-model="datetime" granularity="second" placeholder="选择日期时间" ariaLabel="选择日期时间（含秒）" />
      <p class="text-xs text-muted-foreground">
        已选：{{ datetime ? \`\${datetime.getFullYear()}年\${datetime.getMonth() + 1}月\${datetime.getDate()}日 \${String(datetime.getHours()).padStart(2, '0')}:\${String(datetime.getMinutes()).padStart(2, '0')}:\${String(datetime.getSeconds()).padStart(2, '0')}\` : '未选择' }}
      </p>
    </div>
  </div>
</template>
`;export{e as default};