var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Rate, Label } from '@/components/ui'

const score = ref(3)
<\/script>

<template>
  <div class="grid gap-2 rounded-xl border border-border p-6">
    <Label>评分（点击当前值清零）</Label>
    <Rate v-model="score" />
    <p class="text-xs text-muted-foreground">当前：{{ score }} 星</p>
    <Rate :model-value="4" disabled />
  </div>
</template>
`;export{e as default};