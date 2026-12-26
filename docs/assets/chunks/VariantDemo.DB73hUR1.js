var e=`<script setup lang="ts">
import { Trash2 } from '@lucide/vue'
import { Button } from '@/components/ui'
<\/script>

<template>
  <div class="flex flex-wrap items-center gap-3 rounded-xl border border-border p-6">
    <!-- 涟漪默认关闭，此处显式开启作演示 -->
    <Button :ripple="true">主要按钮</Button>
    <Button variant="secondary">次要按钮</Button>
    <Button variant="destructive"><Trash2 />删除</Button>
    <Button variant="outline">描边按钮</Button>
    <Button variant="ghost">幽灵按钮</Button>
    <Button variant="link">链接按钮</Button>
  </div>
</template>
`;export{e as default};