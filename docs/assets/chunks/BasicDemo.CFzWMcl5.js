var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Select, Label } from '@/components/ui'

// Select 泛型化后 v-model 需绑定 V | undefined 类型（undefined = 未选/已清除）
const city = ref<string | undefined>(undefined)
const cities = [
  { value: 'bj', label: '北京' },
  { value: 'sh', label: '上海' },
  { value: 'sz', label: '深圳' },
  { value: 'hz', label: '杭州' },
]
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <div class="grid max-w-xs gap-2">
      <Label>城市</Label>
      <Select v-model="city" :items="cities" ariaLabel="选择城市" />
      <p class="text-xs text-muted-foreground">已选：{{ city }}</p>
    </div>
  </div>
</template>
`;export{e as default};