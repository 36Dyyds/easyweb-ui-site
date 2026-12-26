var e=`<script setup lang="ts">
import { ref } from 'vue'
import { ResizableGroup, ResizablePanel, ResizableHandle } from '@/components/ui'

const sizes = ref<number[] | undefined>(undefined)
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <div class="grid gap-2">
      <ResizableGroup v-model:layout="sizes" class="h-44 rounded-lg border border-border bg-background">
        <ResizablePanel :min-size="20" class="flex items-center justify-center bg-muted/40 text-sm text-muted-foreground">
          左侧面板
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel :min-size="20" class="flex items-center justify-center bg-muted/20 text-sm text-muted-foreground">
          右侧面板
        </ResizablePanel>
      </ResizableGroup>
      <p class="text-xs text-muted-foreground">
        尺寸：{{ sizes ? sizes.map((s) => \`\${Math.round(s)}%\`).join(' / ') : '自动分配' }}
      </p>
    </div>
  </div>
</template>
`;export{e as default};