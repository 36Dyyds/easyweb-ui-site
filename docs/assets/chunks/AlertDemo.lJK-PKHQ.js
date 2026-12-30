var e=`<script setup lang="ts">
import { CircleCheck, CircleX, Info, TriangleAlert } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui'
<\/script>

<template>
  <div class="flex flex-col gap-3 rounded-xl border border-border p-6">
    <Alert variant="info">
      <Info />
      <AlertTitle>提示</AlertTitle>
      <AlertDescription>系统将于今晚 23:00 例行维护。</AlertDescription>
    </Alert>
    <Alert variant="success">
      <CircleCheck />
      <AlertTitle>保存成功</AlertTitle>
      <AlertDescription>你的更改已同步到所有设备。</AlertDescription>
    </Alert>
    <Alert variant="warning">
      <TriangleAlert />
      <AlertTitle>注意</AlertTitle>
      <AlertDescription>当前浏览器版本过低，部分功能不可用。</AlertDescription>
    </Alert>
    <Alert variant="destructive">
      <CircleX />
      <AlertTitle>操作失败</AlertTitle>
      <AlertDescription>服务器返回 500，请稍后重试。</AlertDescription>
    </Alert>
  </div>
</template>
`;export{e as default};