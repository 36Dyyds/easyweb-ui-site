var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Slider, Label } from '@/components/ui'

const val = ref([42])
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <div class="grid max-w-sm gap-3">
      <Label>音量</Label>
      <Slider v-model="val" :min="0" :max="100" :step="1" ariaLabel="音量" />
      <p class="text-xs text-muted-foreground">当前值：{{ val[0] }}</p>
    </div>
  </div>
</template>
`;export{e as default};