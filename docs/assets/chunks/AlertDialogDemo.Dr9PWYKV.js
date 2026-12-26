var e=`<script setup lang="ts">
import { ref } from 'vue'
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
  Button,
  toast,
} from '@/components/ui'
import { Trash2 } from '@lucide/vue'

const open = ref(false)
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <AlertDialog v-model:open="open">
      <AlertDialogTrigger>
        <Button variant="destructive"><Trash2 />不可逆操作</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>确认清空回收站？</AlertDialogTitle>
        <AlertDialogDescription>
          此操作不可撤销。AlertDialog 不响应外部点击，需要明确选择。
        </AlertDialogDescription>
        <div class="mt-2 flex justify-end gap-3">
          <AlertDialogCancel>
            <Button variant="outline">取消</Button>
          </AlertDialogCancel>
          <AlertDialogAction>
            <Button variant="destructive" @click="toast({ title: '回收站已清空', variant: 'destructive' })">确认清空</Button>
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  </div>
</template>
`;export{e as default};