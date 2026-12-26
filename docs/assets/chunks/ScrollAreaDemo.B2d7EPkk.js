var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Button, ScrollArea } from '@/components/ui'

// scrollTo 编程式滚动
const scrollDemo = ref<{ scrollTo: (t: number | ScrollToOptions) => void } | null>(null)
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <ScrollArea ref="scrollDemo" class="h-40 w-full">
      <div class="space-y-2 pr-3">
        <p v-for="i in 20" :key="i" class="text-sm text-muted-foreground">
          滚动条区域示例文字第 {{ i }} 行——右侧滚动条由 ScrollArea 渲染。
        </p>
      </div>
    </ScrollArea>
    <div class="mt-3 flex items-center gap-2">
      <Button size="sm" variant="outline" @click="scrollDemo?.scrollTo({ top: 0, behavior: 'smooth' })">回到顶部</Button>
      <Button size="sm" variant="outline" @click="scrollDemo?.scrollTo({ top: 9999, behavior: 'smooth' })">跳到末尾</Button>
    </div>
  </div>
</template>
`;export{e as default};