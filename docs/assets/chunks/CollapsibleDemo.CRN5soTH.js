var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Collapsible } from '@/components/ui'

const open = ref(false)
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Collapsible v-model:open="open" title="查看实现细节">
      Collapsible 用于折叠单个区域，内容随 open 状态显隐，触发器带旋转箭头。
    </Collapsible>
  </div>
</template>
`;export{e as default};