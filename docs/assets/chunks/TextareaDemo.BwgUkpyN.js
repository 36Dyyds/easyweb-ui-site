var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Textarea, Label } from '@/components/ui'

const bio = ref('')
const feedback = ref('')
<\/script>

<template>
  <div class="flex flex-col gap-4 rounded-xl border border-border p-6">
    <div class="grid gap-2">
      <Label for="bio">个人简介</Label>
      <Textarea id="bio" v-model="bio" :rows="4" placeholder="简单介绍一下自己…" />
    </div>
    <div class="grid gap-2">
      <Label for="feedback">意见反馈</Label>
      <Textarea
        id="feedback"
        v-model="feedback"
        :rows="1"
        allow-clear
        show-count
        :max-length="200"
        placeholder="请描述您遇到的问题（最多 200 字，可一键清空）…"
      />
    </div>
  </div>
</template>
`;export{e as default};