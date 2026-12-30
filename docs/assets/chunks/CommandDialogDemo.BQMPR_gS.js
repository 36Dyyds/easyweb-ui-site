var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Button, CommandDialog, toast } from '@/components/ui'
import type { CommandItem } from '@/components/ui/command'

// 受控开合演示：不传 hotkey（快捷键唤起由 CommandDemo 卡演示，两个实例同时注册 Mod+K 会互相叠加触发）
const open = ref(false)

const commandItems: CommandItem[] = [
  { label: '新建文档', hint: 'Ctrl+N' },
  { label: '切换主题', hint: 'Ctrl+J' },
  { label: '打开设置', hint: 'Ctrl+,' },
]

function onSelect(item: CommandItem) {
  toast({ title: \`执行「\${item.label}」\`, variant: 'success' })
}
<\/script>

<template>
  <div class="flex flex-col gap-4 rounded-xl border border-border p-6">
    <Button class="self-start" @click="open = true">打开命令面板</Button>
    <CommandDialog v-model:open="open" :items="commandItems" @select="onSelect" />
    <p class="text-xs text-muted-foreground">选中命令后面板自动收起并弹出成功 toast；Esc 或点击面板外也可关闭，可反复演示。</p>
  </div>
</template>
`;export{e as default};