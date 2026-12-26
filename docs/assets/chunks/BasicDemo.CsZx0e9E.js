var e=`<script setup lang="ts">
import { Image } from '@/components/ui'
// 本地示例图（src/assets/images/，无外部网络依赖）
import demoIllustration from '@/assets/images/demo-illustration.png'
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Image :src="demoIllustration" alt="示例插画图" class="h-40 w-56" />
    <p class="mt-2 text-xs text-muted-foreground">悬停出现预览遮罩，点击打开大图（viewerjs 内核，Esc 关闭）。</p>
  </div>
</template>
`;export{e as default};