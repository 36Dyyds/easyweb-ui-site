var e=`<script setup lang="ts">
import { ref } from 'vue'
import { RadioGroup, Radio } from '@/components/ui'

const plan = ref('pro')
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <RadioGroup v-model="plan">
      <Radio value="free">免费版</Radio>
      <Radio value="pro">专业版（¥49/月）</Radio>
      <Radio value="team">团队版（¥199/月）</Radio>
      <Radio value="off" :disabled="true">已下架套餐</Radio>
    </RadioGroup>
    <p class="mt-2 text-xs text-muted-foreground">已选：{{ plan }}</p>
  </div>
</template>
`;export{e as default};