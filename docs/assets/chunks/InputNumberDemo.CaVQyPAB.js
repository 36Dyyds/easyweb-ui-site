var e=`<script setup lang="ts">
import { ref } from 'vue'
import { InputNumber, Label } from '@/components/ui'

const qty = ref<number | undefined>(1)
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <div class="grid max-w-xs gap-2">
      <Label>数量（0 - 99）</Label>
      <InputNumber v-model="qty" :min="0" :max="99" :step="1" aria-label="数量" />
      <p class="text-xs text-muted-foreground">当前值：{{ qty ?? '（空）' }}</p>
    </div>
  </div>
</template>
`;export{e as default};