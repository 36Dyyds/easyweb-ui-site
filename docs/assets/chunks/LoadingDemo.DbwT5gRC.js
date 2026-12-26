var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Button } from '@/components/ui'

const loading = ref(false)

function fakeSubmit() {
  loading.value = true
  setTimeout(() => (loading.value = false), 1500)
}
<\/script>

<template>
  <div class="flex flex-col gap-3 rounded-xl border border-border p-6">
    <div class="flex flex-wrap items-center gap-3">
      <Button :loading="loading" @click="fakeSubmit">点击提交</Button>
      <Button variant="outline" :loading="loading" @click="fakeSubmit">描边加载</Button>
    </div>
    <p class="text-xs text-muted-foreground">loading 期间按钮自动禁用并显示 spinner，1.5s 后恢复，可反复演示。</p>
  </div>
</template>
`;export{e as default};