var e=`<script setup lang="ts">
import { BackTop } from '@/components/ui'
<\/script>

<template>
  <!-- 页面内容需足够长才能触发 -->
  <div class="rounded-xl border border-border p-6">
    <BackTop :visible-height="300" />
    <p class="text-sm text-muted-foreground">页面滚动超过阈值后，右下角会出现回到顶部按钮（点击平滑回顶）。</p>
  </div>
</template>
`;export{e as default};