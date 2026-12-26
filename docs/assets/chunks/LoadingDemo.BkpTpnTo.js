var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Statistic, Button } from '@/components/ui'

const statLoading = ref(false)
const statValue = ref(5280)

function refreshStat() {
  statLoading.value = true
  setTimeout(() => {
    statValue.value = Math.round(1000 + Math.random() * 9000)
    statLoading.value = false
  }, 1000)
}
<\/script>

<template>
  <div class="flex flex-col gap-2 rounded-xl border border-border p-6">
    <Statistic title="今日下载" :value="statValue" :loading="statLoading" />
    <Button size="sm" variant="outline" class="w-fit" @click="refreshStat">刷新（演示 loading）</Button>
  </div>
</template>
`;export{e as default};