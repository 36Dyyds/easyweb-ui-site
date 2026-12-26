var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Button, Tooltip } from '@/components/ui'

// 受控模式：open 由外部变量控制，Esc / 移开关闭会同步回写
const ctrlOpen = ref(false)
<\/script>

<template>
  <div class="flex flex-wrap items-center gap-3 rounded-xl border border-border p-6">
    <Tooltip v-model:open="ctrlOpen" content="受控模式：由外部变量控制开合">
      <Button variant="secondary" @click="ctrlOpen = !ctrlOpen">受控提示（点我切换）</Button>
    </Tooltip>
  </div>
</template>
`;export{e as default};