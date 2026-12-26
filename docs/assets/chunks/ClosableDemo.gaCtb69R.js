var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Tag } from '@/components/ui'

const initialTags = ['前端', 'Vue', 'TypeScript', '组件库']
const tagList = ref([...initialTags])
<\/script>

<template>
  <div class="flex flex-col gap-3 rounded-xl border border-border p-6">
    <div class="flex flex-wrap items-center gap-3">
      <Tag v-for="t in tagList" :key="t" closable @close="tagList = tagList.filter((x) => x !== t)">
        {{ t }}
      </Tag>
      <span v-if="tagList.length === 0" class="text-xs text-muted-foreground">全部移除后无内容可展示</span>
    </div>
    <div v-if="tagList.length < initialTags.length">
      <button
        type="button"
        class="cursor-pointer text-xs text-muted-foreground underline underline-offset-2 transition-colors hover:text-foreground outline-2 outline-transparent focus-visible:ring-2 focus-visible:ring-ring/50"
        @click="tagList = [...initialTags]"
      >
        重置标签
      </button>
    </div>
  </div>
</template>
`;export{e as default};