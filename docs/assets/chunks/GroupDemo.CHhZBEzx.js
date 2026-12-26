var e=`<script setup lang="ts">
import { ref, watch } from 'vue'
import { Checkbox } from '@/components/ui'

// 全选 / 半选组：子项部分选中时全选框显示 indeterminate 半选态
const allPicked = ref(false)
const subPicked = ref([true, true, false])
watch(
  subPicked,
  (v) => {
    allPicked.value = v.every(Boolean)
  },
  { deep: true }
)
function toggleAll() {
  const target = !subPicked.value.every(Boolean)
  subPicked.value = subPicked.value.map(() => target)
}
<\/script>

<template>
  <div class="flex flex-col gap-2 rounded-xl border border-border p-6">
    <Checkbox :indeterminate="!allPicked && subPicked.some(Boolean)" :model-value="allPicked" @update:model-value="toggleAll">全选（子项部分选中显示半选态）</Checkbox>
    <div class="ml-6 flex flex-col gap-2">
      <Checkbox v-model="subPicked[0]">选项一</Checkbox>
      <Checkbox v-model="subPicked[1]">选项二</Checkbox>
      <Checkbox v-model="subPicked[2]">选项三</Checkbox>
    </div>
  </div>
</template>
`;export{e as default};