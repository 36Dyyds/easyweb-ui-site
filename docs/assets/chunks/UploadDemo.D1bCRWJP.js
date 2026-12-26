var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Upload } from '@/components/ui'
import type { UploadFile } from '@/components/ui/upload'

const uploadList = ref<UploadFile[]>([])

/** 接管上传实现：.fail 结尾的文件演示失败路径 */
function mockUpload(opt: {
  file: File
  onProgress: (p: number) => void
  onSuccess: () => void
  onError: (m: string) => void
}) {
  if (opt.file.name.endsWith('.fail')) {
    opt.onProgress(40)
    setTimeout(() => opt.onError('演示：该文件类型被拒绝'), 400)
    return
  }
  let pct = 0
  const t = setInterval(() => {
    pct += 10 + Math.round(Math.random() * 15)
    if (pct >= 100) {
      clearInterval(t)
      opt.onProgress(100)
      opt.onSuccess()
    } else {
      opt.onProgress(pct)
    }
  }, 120)
}
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Upload v-model:file-list="uploadList" multiple :custom-request="mockUpload">
      <template #hint>以 .fail 结尾的文件将演示上传失败路径</template>
    </Upload>
  </div>
</template>
`;export{e as default};