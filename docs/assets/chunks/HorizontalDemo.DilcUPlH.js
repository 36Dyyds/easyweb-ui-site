var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Steps, Button, toast } from '@/components/ui'

const currentStep = ref(1)
const steps = [{ title: '填写信息' }, { title: '确认订单', description: '检查明细' }, { title: '完成' }]
<\/script>

<template>
  <div class="flex flex-col gap-4 rounded-xl border border-border p-6">
    <Steps v-model:current="currentStep" :steps="steps" />
    <div class="flex items-center gap-2 self-center">
      <Button size="sm" variant="outline" :disabled="currentStep === 0" @click="currentStep--">上一步</Button>
      <!-- 最后一步显示“完成”并触发提交反馈；仅在中间步骤才显示“下一步”，
           避免出现一个永远点不了的禁用按钮 -->
      <Button v-if="currentStep < steps.length - 1" size="sm" @click="currentStep++">下一步</Button>
      <Button v-else size="sm" @click="toast({ title: '流程已完成', description: '所有步骤已确认提交', variant: 'success' })">完成</Button>
    </div>
  </div>
</template>
`;export{e as default};