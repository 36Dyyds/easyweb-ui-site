var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Popover, Button } from '@/components/ui'

const open = ref(false)
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Popover v-model:open="open">
      <Button variant="secondary">气泡卡片</Button>
      <template #content>
        <h3 class="mb-1 font-semibold">快捷设置</h3>
        <p class="text-sm text-muted-foreground">点击外部区域或 Esc 关闭气泡。</p>
        <Button size="sm" class="mt-3" @click="open = false">我知道了</Button>
      </template>
    </Popover>
  </div>
</template>
`;export{e as default};