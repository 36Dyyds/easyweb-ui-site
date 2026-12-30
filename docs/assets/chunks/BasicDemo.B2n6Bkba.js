var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Toggle } from '@/components/ui'

const on = ref(true)
<\/script>

<template>
  <div class="flex items-center gap-3 rounded-xl border border-border p-6">
    <Toggle v-model="on" variant="outline" aria-label="切换加粗">
      <span class="font-bold">B</span>
    </Toggle>
    <span class="text-xs text-muted-foreground">加粗：{{ on ? '开' : '关' }}</span>
  </div>
</template>
`;export{e as default};