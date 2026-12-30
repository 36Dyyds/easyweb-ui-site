var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Steps } from '@/components/ui'

const vStep = ref(1)
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Steps
      v-model:current="vStep"
      orientation="vertical"
      class="max-w-xs"
      :steps="[
        { title: '填写信息', description: '基本信息与联系方式' },
        { title: '验证身份', description: '短信验证码校验' },
        { title: '完成（单步禁用）', disabled: true },
      ]"
    />
  </div>
</template>
`;export{e as default};