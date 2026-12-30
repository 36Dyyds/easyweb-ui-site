var e=`<script setup lang="ts">
import { ref } from 'vue'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui'

const alignMode = ref('left')
<\/script>

<template>
  <div class="flex items-center gap-6 rounded-xl border border-border p-6">
    <ToggleGroup v-model="alignMode" type="single">
      <ToggleGroupItem value="left">左对齐</ToggleGroupItem>
      <ToggleGroupItem value="center">居中</ToggleGroupItem>
      <ToggleGroupItem value="right">右对齐</ToggleGroupItem>
    </ToggleGroup>
    <span class="text-xs text-muted-foreground">对齐：{{ alignMode || '未选' }}</span>
  </div>
</template>
`;export{e as default};