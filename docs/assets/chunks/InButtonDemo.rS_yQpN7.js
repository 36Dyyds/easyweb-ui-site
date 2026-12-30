var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Spinner, Button } from '@/components/ui'
import { LoaderCircle } from '@lucide/vue'

const loading = ref(false)
function fakeSubmit() {
  loading.value = true
  setTimeout(() => (loading.value = false), 1500)
}
<\/script>

<template>
  <div class="flex items-center gap-6 rounded-xl border border-border p-6">
    <Spinner class="animate-spin" />
    <Button :disabled="loading" @click="fakeSubmit">
      <LoaderCircle v-if="loading" class="animate-spin" />
      <template v-else>点击提交</template>
    </Button>
  </div>
</template>
`;export{e as default};