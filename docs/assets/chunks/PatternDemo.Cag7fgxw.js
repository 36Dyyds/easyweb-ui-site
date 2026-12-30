var e=`<script setup lang="ts">
import { ref } from 'vue'
import { InputOtp, Label } from '@/components/ui'

const inviteCode = ref('')
<\/script>

<template>
  <div class="grid gap-3 rounded-xl border border-border p-6">
    <Label>邀请码（字母 + 数字，pattern 限制）</Label>
    <InputOtp v-model="inviteCode" :length="4" pattern="[0-9a-zA-Z]*" />
    <p class="text-xs text-muted-foreground">已输入：{{ inviteCode || '（空）' }}（仅字母数字）</p>
  </div>
</template>
`;export{e as default};