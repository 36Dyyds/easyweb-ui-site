var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Calendar } from '@/components/ui'

const date = ref<Date | undefined>(new Date())
<\/script>

<template>
  <div class="grid gap-2 rounded-xl border border-border p-6">
    <Calendar v-model="date" class="rounded-lg border border-border" />
    <p class="text-xs text-muted-foreground">
      已选：{{ date ? date.toLocaleDateString('zh-CN') : '未选择' }}
    </p>
  </div>
</template>
`;export{e as default};