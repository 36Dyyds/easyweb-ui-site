var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, Button, toast } from '@/components/ui'
import { Trash2 } from '@lucide/vue'

const open = ref(false)
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Dialog v-model:open="open">
      <DialogTrigger>
        <Button>打开对话框</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>确认删除？</DialogTitle>
        <DialogDescription>
          此操作将永久删除该项目，且不可恢复。焦点会自动锁定在对话框内，Esc 可关闭。
        </DialogDescription>
        <div class="mt-2 flex justify-end gap-3">
          <Button variant="outline" @click="open = false">取消</Button>
          <Button variant="destructive" @click="open = false; toast({ title: '已删除', variant: 'destructive' })">
            <Trash2 />确认删除
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  </div>
</template>
`;export{e as default};