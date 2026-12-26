var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Segmented } from '@/components/ui'

const segTheme = ref('light')
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Segmented
      v-model="segTheme"
      block
      class="max-w-xs"
      :options="[{ label: '浅色', value: 'light' }, { label: '深色', value: 'dark' }]"
    />
  </div>
</template>
`;export{e as default};