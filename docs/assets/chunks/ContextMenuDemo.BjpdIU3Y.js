var e=`<script setup lang="ts">
import { ContextMenu } from '@/components/ui'
import { toast } from '@/components/ui/toast'
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <ContextMenu
      label="文件操作"
      :items="[
        { label: '打开' },
        { label: '重命名' },
        { label: '导出为', separatorBefore: true, children: [
          { label: '导出为 PDF' },
          { label: '导出为 Word' },
          { label: '导出为图片' },
        ] },
        { label: '删除', destructive: true, separatorBefore: true },
        { label: '复制链接', disabled: true },
      ]"
      @select="(it) => toast({ title: \`右键选择了「\${it.label}」\` })"
    >
      <div class="flex h-28 cursor-default select-none items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground">
        右键点击此区域（含子菜单）
      </div>
    </ContextMenu>
  </div>
</template>
`;export{e as default};