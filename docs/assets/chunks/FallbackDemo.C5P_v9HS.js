var e=`<script setup lang="ts">
import { Avatar } from '@/components/ui'
<\/script>

<template>
  <div class="flex flex-wrap items-center gap-3 rounded-xl border border-border p-6">
    <!-- 图片加载失败自动回退到 fallback 文字 -->
    <Avatar src="https://invalid.invalid/broken.jpg" fallback="LS" alt="李四" />
    <Avatar fallback="EW" />
  </div>
</template>
`;export{e as default};