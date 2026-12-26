var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Slider, Label } from '@/components/ui'

const range = ref([20, 80])
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <div class="grid max-w-sm gap-3">
      <Label>价格区间</Label>
      <Slider v-model="range" :min="0" :max="100" :step="5" :ariaLabel="['起始值', '结束值']" />
      <p class="text-xs text-muted-foreground">区间：{{ range[0] }} ~ {{ range[1] }}</p>
    </div>
  </div>
</template>
`;export{e as default};