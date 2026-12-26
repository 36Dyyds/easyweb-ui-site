var e=`<script setup lang="ts">
import { Button, toast } from '@/components/ui'
<\/script>

<template>
  <div class="flex flex-wrap items-center gap-3 rounded-xl border border-border p-6">
    <Button variant="outline" @click="toast({ title: '已保存草稿' })">普通提示</Button>
    <Button variant="outline" @click="toast({ title: '发布成功', description: '文章「Hello World」已上线', variant: 'success' })">成功提示</Button>
    <Button variant="outline" @click="toast({ title: '网络错误', description: '请检查连接后重试', variant: 'destructive' })">错误提示</Button>
  </div>
</template>
`;export{e as default};