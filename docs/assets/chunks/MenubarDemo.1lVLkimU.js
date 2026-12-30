var e=`<script setup lang="ts">
import { ref } from 'vue'
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarCheckboxItem,
  MenubarLabel,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
  toast,
} from '@/components/ui'

const menuVal = ref<string | undefined>(undefined)
const undoOn = ref(false)
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Menubar v-model="menuVal">
      <MenubarMenu>
        <MenubarTrigger>文件</MenubarTrigger>
        <MenubarContent>
          <MenubarItem shortcut="Ctrl+N" @select="toast({ title: '新建文件' })">新建</MenubarItem>
          <MenubarItem shortcut="Ctrl+O" @select="toast({ title: '打开文件' })">打开</MenubarItem>
          <MenubarSeparator />
          <MenubarCheckboxItem v-model:checked="undoOn">自动保存</MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarLabel>同步</MenubarLabel>
          <MenubarItem disabled>离线同步</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>编辑</MenubarTrigger>
        <MenubarContent>
          <MenubarItem shortcut="Ctrl+Z">撤销</MenubarItem>
          <MenubarItem shortcut="Ctrl+Y" destructive>重做并清空</MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>查找和替换</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>查找…</MenubarItem>
              <MenubarItem>替换…</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  </div>
</template>
`;export{e as default};