var e=`<script setup lang="ts">
import { ref } from 'vue'
import { InputOtp, Button, toast } from '@/components/ui'

const code = ref('')
<\/script>

<template>
  <div class="grid gap-3 rounded-xl border border-border p-6">
    <InputOtp v-model="code" :length="6" />
    <p class="text-xs text-muted-foreground">已输入：{{ code || '（空）' }}</p>
    <Button size="sm" class="w-fit" :disabled="code.length < 6" @click="toast({ title: '验证通过', description: \`验证码 \${code} 校验成功（演示反馈）\`, variant: 'success' })">验证</Button>
  </div>
</template>
`;export{e as default};