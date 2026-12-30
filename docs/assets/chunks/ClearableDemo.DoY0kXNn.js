var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Input } from '@/components/ui'

const cleared = ref('')
<\/script>

<template>
  <div class="flex flex-col gap-4 rounded-xl border border-border p-6">
    <Input v-model="cleared" allow-clear placeholder="可清空输入" />
    <p class="text-xs text-muted-foreground">有值即显示清除图标，点击清空：{{ cleared || '（空）' }}</p>
  </div>
</template>
`;export{e as default};