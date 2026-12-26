var e=`<script setup lang="ts">
import { Calendar, LogOut, Moon, Settings, User } from '@lucide/vue'
import { ref } from 'vue'
import { Command, CommandDialog, toast } from '@/components/ui'

defineProps<{
  /** 嵌入模式（由文档站 ComponentDemo 传入，保留兼容） */
  embed?: boolean
}>()

const commandItems = [
  { label: '新建文件', hint: 'Ctrl+N', icon: Calendar },
  { label: '打开设置', hint: 'Ctrl+,', icon: Settings },
  { label: '个人资料', icon: User },
  { label: '退出登录', icon: LogOut },
]

// Ctrl+K 唤起的命令对话框
const dialogOpen = ref(false)
const dialogItems = [
  { label: '切换主题', icon: Moon, hint: 'Ctrl+K' },
  { label: '打开设置', icon: Settings },
  { label: '新建文件', icon: Calendar },
]

function onSelect(it: { label: string }) {
  toast({ title: \`执行「\${it.label}」\` })
}
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Command class="max-w-sm" :items="commandItems" @select="onSelect" />
    <p class="mt-3 text-xs text-muted-foreground">按 Ctrl + K 全局唤起命令对话框（再按一次关闭）</p>
    <CommandDialog v-model:open="dialogOpen" hotkey="Ctrl+K" :items="dialogItems" @select="onSelect" />
  </div>
</template>
`;export{e as default};