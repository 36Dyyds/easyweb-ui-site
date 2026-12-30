var e=`<script setup lang="ts">
import { DropdownMenu, toast } from '@/components/ui'

function onSelect(it: { label: string }) {
  toast({ title: \`选择了「\${it.label}」\` })
}
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <DropdownMenu
      label="账户操作"
      trigger="下拉菜单"
      :items="[
        { label: '查看资料' },
        { label: '重命名' },
        { label: '归档', separatorBefore: true },
        { label: '删除', destructive: true },
        { label: '停用账户', disabled: true },
      ]"
      @select="onSelect"
    />
  </div>
</template>
`;export{e as default};