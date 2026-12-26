var e=`<script setup lang="ts">
import { Button, Tooltip } from '@/components/ui'
<\/script>

<template>
  <div class="flex flex-wrap items-center gap-3 rounded-xl border border-border p-6">
    <Tooltip content="点击发布当前内容"><Button>发布</Button></Tooltip>
    <Tooltip content="删除后不可恢复" side="bottom"><Button variant="outline">危险操作</Button></Tooltip>
  </div>
</template>
`;export{e as default};