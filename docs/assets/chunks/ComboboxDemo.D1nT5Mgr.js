var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Combobox, Label } from '@/components/ui'

const lang = ref('zh')
const langs = [
  { value: 'zh', label: '简体中文' },
  { value: 'en', label: 'English' },
  { value: 'ja', label: '日本語' },
  { value: 'ko', label: '한국어' },
  { value: 'fr', label: 'Français' },
]
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <div class="grid max-w-xs gap-2">
      <Label>语言（支持输入过滤）</Label>
      <Combobox v-model="lang" :items="langs" ariaLabel="选择语言" />
      <p class="text-xs text-muted-foreground">已选：{{ lang }}</p>
    </div>
  </div>
</template>
`;export{e as default};