var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Checkbox } from '@/components/ui'

const agree = ref(false)
<\/script>

<template>
  <div class="flex flex-col gap-3 rounded-xl border border-border p-6">
    <Checkbox v-model="agree">我已阅读并同意服务条款</Checkbox>
    <Checkbox :disabled="true">禁用选项</Checkbox>
    <p class="text-xs text-muted-foreground">当前状态：{{ agree ? '已勾选' : '未勾选' }}；勾选后按 Space 可切换。</p>
  </div>
</template>
`;export{e as default};