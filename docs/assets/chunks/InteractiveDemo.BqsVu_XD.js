var e=`<script setup lang="ts">
import { Button, toast } from '@/components/ui'

function clickableToast() {
  toast({
    title: '可点击提示',
    description: '点击这条提示触发回调',
    onClick: () => toast({ title: '提示被点击了！' }),
  })
}
<\/script>

<template>
  <div class="flex flex-wrap items-center gap-3 rounded-xl border border-border p-6">
    <Button variant="ghost" @click="clickableToast">可点击提示</Button>
    <Button variant="ghost" @click="toast({ title: '10 秒后消失', duration: 10000 })">自定义时长</Button>
  </div>
</template>
`;export{e as default};