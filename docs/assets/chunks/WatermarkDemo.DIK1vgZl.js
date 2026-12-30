var e=`<script setup lang="ts">
import { Watermark } from '@/components/ui'
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Watermark
      content="EasyWeb UI 内部资料"
      class="flex min-h-48 items-center justify-center rounded-lg bg-muted/40"
    >
      <div class="grid gap-1.5 rounded-lg border border-border bg-background p-4 text-sm text-muted-foreground">
        <p>受水印保护的敏感内容区域。</p>
        <p>水印由 canvas 平铺绘制，不阻挡交互。</p>
      </div>
    </Watermark>
  </div>
</template>
`;export{e as default};