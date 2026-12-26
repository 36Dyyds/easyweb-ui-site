var e=`<script setup lang="ts">
import { HoverCard, Avatar } from '@/components/ui'
// 本地 AI 娘化头像（src/assets/avatars/，无外部网络依赖）
import avatarAiPink from '@/assets/avatars/avatar-ai-pink.png'
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <HoverCard>
      <span class="cursor-default border-b border-dashed border-muted-foreground text-sm underline-offset-4">
        悬停查看开发者资料
      </span>
      <template #content>
        <div class="flex items-start gap-3">
          <Avatar :src="avatarAiPink" fallback="EW" size="lg" alt="开发者头像" />
          <div>
            <p class="font-semibold">easyweb</p>
            <p class="text-sm text-muted-foreground">@easyweb-dev · 63 个组件的作者</p>
          </div>
        </div>
      </template>
    </HoverCard>
  </div>
</template>
`;export{e as default};