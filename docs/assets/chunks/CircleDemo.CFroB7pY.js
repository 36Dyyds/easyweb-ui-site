var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Progress } from '@/components/ui'

const circleVal = ref(66)
<\/script>

<template>
  <div class="flex items-center gap-4 rounded-xl border border-border p-6">
    <Progress v-model="circleVal" type="circle" />
    <Progress v-model="circleVal" type="circle" class="size-16" />
    <p class="text-xs text-muted-foreground">环形进度（v-model 同步）</p>
  </div>
</template>
`;export{e as default};