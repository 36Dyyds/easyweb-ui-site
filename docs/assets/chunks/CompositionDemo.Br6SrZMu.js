var e=`<script setup lang="ts">
import { Avatar, Skeleton } from '@/components/ui'
// 本地 AI 娘化头像（src/assets/avatars/，无外部网络依赖）
import avatarAiGold from '@/assets/avatars/avatar-ai-gold.png'
<\/script>

<template>
  <div class="flex items-center gap-4 rounded-xl border border-border p-6">
    <Avatar :src="avatarAiGold" fallback="EW" alt="用户头像" />
    <div class="w-full space-y-2">
      <Skeleton class="h-4 w-3/4" />
      <Skeleton class="h-4 w-1/2" />
    </div>
  </div>
</template>
`;export{e as default};