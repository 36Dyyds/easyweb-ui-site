var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Switch } from '@/components/ui'

const notifOn = ref(true)
<\/script>

<template>
  <div class="flex items-center gap-3 rounded-xl border border-border p-6">
    <Switch v-model="notifOn" aria-label="接收通知" />
    <span class="text-sm">接收通知（{{ notifOn ? '开' : '关' }}）</span>
  </div>
</template>
`;export{e as default};