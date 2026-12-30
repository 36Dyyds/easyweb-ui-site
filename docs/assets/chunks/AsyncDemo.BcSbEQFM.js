var e=`<script setup lang="ts">
import { Popconfirm, Button, toast } from '@/components/ui'

// 异步删除：confirm 返回 Promise，确认按钮自动 loading，resolve 后气泡关闭
function fakeDelete() {
  return new Promise<void>((resolve) =>
    setTimeout(() => {
      toast({ title: '已删除', variant: 'destructive' })
      resolve()
    }, 1500)
  )
}
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Popconfirm title="确定删除这条记录吗？" @confirm="fakeDelete">
      <Button variant="outline">气泡确认</Button>
    </Popconfirm>
    <p class="mt-2 text-xs text-muted-foreground">确认返回 Promise 时按钮自动 loading，气泡保持打开直至完成。</p>
  </div>
</template>
`;export{e as default};