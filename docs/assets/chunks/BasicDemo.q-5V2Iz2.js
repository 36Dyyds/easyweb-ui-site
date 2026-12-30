var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Segmented } from '@/components/ui'

const segVal = ref('day')
<\/script>

<template>
  <div class="flex flex-wrap items-center gap-4 rounded-xl border border-border p-6">
    <Segmented
      v-model="segVal"
      :options="[
        { label: '按日', value: 'day' },
        { label: '按周', value: 'week' },
        { label: '按月', value: 'month' },
        { label: '已停用', value: 'off', disabled: true },
      ]"
    />
    <span class="text-xs text-muted-foreground">统计口径：{{ segVal }}</span>
  </div>
</template>
`;export{e as default};