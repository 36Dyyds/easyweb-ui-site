var e=`<script setup lang="ts">
import { Image } from '@/components/ui'
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Image src="/not-exist-image.jpg" alt="加载失败示例" class="h-32 w-44" />
    <p class="mt-2 text-xs text-muted-foreground">src 加载失败时显示回退占位与失败文案，支持点击重试。</p>
  </div>
</template>
`;export{e as default};