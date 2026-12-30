var e=`<script setup lang="ts">
import { Building2, Landmark } from '@lucide/vue'
import { ref } from 'vue'
import { Select, Label } from '@/components/ui'

// Select 值类型为 string | number | undefined（undefined = 未选/已清除）
const cityG = ref<string | number | undefined>('bj')
const cityItemsG = [
  { value: 'bj', label: '北京', group: '华北', icon: Building2 },
  { value: 'tj', label: '天津', group: '华北', icon: Building2 },
  { value: 'sh', label: '上海', group: '华东', icon: Landmark },
  { value: 'hz', label: '杭州', group: '华东', icon: Landmark },
]
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <div class="grid max-w-xs gap-2">
      <Label>城市</Label>
      <Select v-model="cityG" :items="cityItemsG" ariaLabel="分组下拉示例" />
      <p class="text-xs text-muted-foreground">已选：{{ cityG }}</p>
    </div>
  </div>
</template>
`;export{e as default};