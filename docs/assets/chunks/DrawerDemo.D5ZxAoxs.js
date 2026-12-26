var e=`<script setup lang="ts">
import { ref } from 'vue'
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
  Button,
} from '@/components/ui'

const open = ref(false)
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Drawer v-model:open="open">
      <DrawerTrigger>
        <Button variant="outline">打开抽屉</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerTitle>购物车</DrawerTitle>
        <DrawerDescription>从底部滑入的面板，支持方向键与 Esc 关闭。</DrawerDescription>
        <div class="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">
          这里是抽屉内容区，可以放任意内容。
        </div>
        <DrawerClose class="self-end">
          <Button variant="outline">关闭</Button>
        </DrawerClose>
      </DrawerContent>
    </Drawer>
  </div>
</template>
`;export{e as default};