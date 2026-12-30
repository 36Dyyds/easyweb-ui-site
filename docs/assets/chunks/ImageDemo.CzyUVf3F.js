var e=`<script setup lang="ts">
import { Avatar } from '@/components/ui'
// 本地 AI 娘化头像（src/assets/avatars/avatar-ai-*.png，统一科技娘风格、四色主题，无外部网络依赖）
import avatarAiBlue from '@/assets/avatars/avatar-ai-blue.png'
import avatarAiPink from '@/assets/avatars/avatar-ai-pink.png'
import avatarAiGold from '@/assets/avatars/avatar-ai-gold.png'
import avatarAiCyan from '@/assets/avatars/avatar-ai-cyan.png'
<\/script>

<template>
  <div class="flex flex-wrap items-center gap-3 rounded-xl border border-border p-6">
    <Avatar :src="avatarAiBlue" alt="科技娘头像·蓝" size="sm" />
    <Avatar :src="avatarAiPink" alt="科技娘头像·粉" />
    <Avatar :src="avatarAiGold" alt="科技娘头像·金" size="lg" />
    <Avatar :src="avatarAiCyan" alt="科技娘头像·青" size="lg" fallback="AI" />
  </div>
</template>
`;export{e as default};