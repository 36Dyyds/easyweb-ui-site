var e=`<script setup lang="ts">
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Avatar,
  Badge,
  Button,
} from '@/components/ui'
// 本地 AI 娘化头像（src/assets/avatars/，无外部网络依赖）
import avatarAiBlue from '@/assets/avatars/avatar-ai-blue.png'
import avatarAiPink from '@/assets/avatars/avatar-ai-pink.png'
import avatarAiCyan from '@/assets/avatars/avatar-ai-cyan.png'
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Card>
      <CardHeader class="flex-row items-center gap-4">
        <Avatar :src="avatarAiBlue" fallback="EW" size="lg" alt="用户头像" />
        <div class="space-y-1.5">
          <CardTitle>用户卡片示例</CardTitle>
          <CardDescription>Card 组件族：Header / Title / Description / Content / Footer</CardDescription>
        </div>
        <Badge variant="success" class="ml-auto">在线</Badge>
      </CardHeader>
      <CardContent class="text-sm text-muted-foreground">
        全部由设计令牌驱动，暗色模式自动适配。
      </CardContent>
      <CardFooter class="gap-3">
        <Avatar :src="avatarAiPink" fallback="ZS" alt="用户头像" />
        <Avatar :src="avatarAiCyan" fallback="LS" size="sm" alt="用户头像" />
        <Button variant="outline" size="sm" class="ml-auto">关注</Button>
        <Button size="sm">发消息</Button>
      </CardFooter>
    </Card>
  </div>
</template>
`;export{e as default};