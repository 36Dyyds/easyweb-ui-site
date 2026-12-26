var e=`<script setup lang="ts">
import { Empty, Button } from '@/components/ui'
import { Inbox } from '@lucide/vue'
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Empty description="还没有任何项目，创建第一个吧">
      <template #icon><Inbox class="size-10" /></template>
      <template #actions>
        <Button size="sm">新建项目</Button>
        <Button size="sm" variant="outline">导入</Button>
      </template>
    </Empty>
  </div>
</template>
`;export{e as default};