var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Pagination } from '@/components/ui'

const pageNum = ref(5)
<\/script>

<template>
  <div class="grid gap-6 rounded-xl border border-border p-6">
    <Pagination v-model:page="pageNum" :total="58" :page-size="10" show-jumper />
    <p class="text-xs text-muted-foreground">当前页：{{ pageNum }}（输入页码回车可跳转）</p>
  </div>
</template>
`;export{e as default};