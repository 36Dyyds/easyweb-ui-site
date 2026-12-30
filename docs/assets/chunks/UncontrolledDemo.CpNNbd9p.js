var e=`<script setup lang="ts">
import { Pagination } from '@/components/ui'
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Pagination :default-page="15" :total="200" :page-size="10" :sibling-count="2" />
    <p class="mt-2 text-xs text-muted-foreground">非受控（default-page 内部推进），sibling-count=2 显示更多相邻页码。</p>
  </div>
</template>
`;export{e as default};