var e=`<script setup lang="ts">
import { Heart } from '@lucide/vue'
import { ref } from 'vue'
import { Rate, Label } from '@/components/ui'

const scoreHalf = ref(3.5)
<\/script>

<template>
  <div class="grid gap-2 rounded-xl border border-border p-6">
    <Label>半星评分（自定义心形图标）</Label>
    <Rate v-model="scoreHalf" allow-half>
      <template #icon="{ active }">
        <Heart :class="['size-6', active ? 'fill-destructive text-destructive' : 'text-muted-foreground/40']" />
      </template>
    </Rate>
    <p class="text-xs text-muted-foreground">当前：{{ scoreHalf }} 星（支持 0.5 步进）</p>
  </div>
</template>
`;export{e as default};