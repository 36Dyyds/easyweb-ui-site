var e=`<script setup lang="ts">
import { Popconfirm, Button, toast } from '@/components/ui'
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Popconfirm title="自定义文案" confirm-text="好的" cancel-text="再想想" @confirm="() => {}" @cancel="toast({ title: '已取消' })">
      <Button variant="ghost">自定义按钮文字</Button>
    </Popconfirm>
  </div>
</template>
`;export{e as default};