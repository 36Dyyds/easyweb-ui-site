var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Input, Label } from '@/components/ui'

const username = ref('')
<\/script>

<template>
  <div class="flex flex-col gap-4 rounded-xl border border-border p-6">
    <div class="grid gap-2">
      <Label for="uname">用户名</Label>
      <Input id="uname" v-model="username" placeholder="请输入用户名" />
    </div>
    <p class="text-xs text-muted-foreground">你输入的是：{{ username || '（空）' }}</p>
  </div>
</template>
`;export{e as default};