var e=`<script setup lang="ts">
import { Select } from '@/components/ui'

const cities = [
  { value: 'bj', label: '北京' },
  { value: 'sh', label: '上海' },
  { value: 'sz', label: '深圳' },
  { value: 'hz', label: '杭州' },
]
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <div class="max-w-xs">
      <Select :items="cities" disabled placeholder="禁用状态" ariaLabel="禁用下拉示例" />
    </div>
  </div>
</template>
`;export{e as default};