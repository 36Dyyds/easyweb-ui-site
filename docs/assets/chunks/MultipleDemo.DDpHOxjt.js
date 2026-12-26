var e=`<script setup lang="ts">
import { ref } from 'vue'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui'

// 多选上限：max=2 时第三个选择无效
const tgMax = ref<string[]>([])
const colorName = (v: string) => ({ red: '红', green: '绿', blue: '蓝', yellow: '黄' })[v] ?? v
<\/script>

<template>
  <div class="flex items-center gap-3 rounded-xl border border-border p-6">
    <ToggleGroup v-model="tgMax" type="multiple" :max="2">
      <ToggleGroupItem value="red">红</ToggleGroupItem>
      <ToggleGroupItem value="green">绿</ToggleGroupItem>
      <ToggleGroupItem value="blue">蓝</ToggleGroupItem>
      <ToggleGroupItem value="yellow">黄</ToggleGroupItem>
    </ToggleGroup>
    <span class="text-xs text-muted-foreground">多选上限 2：{{ tgMax.map(colorName).join('、') || '未选' }}</span>
  </div>
</template>
`;export{e as default};