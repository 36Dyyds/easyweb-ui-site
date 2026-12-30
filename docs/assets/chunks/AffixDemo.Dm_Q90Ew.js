var e=`<script setup lang="ts">
import { Affix } from '@/components/ui'
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Affix :offset-top="16">
      <div class="rounded-lg border border-border bg-background px-4 py-2 text-sm shadow-sm">
        Affix 固钉：滚动越过本区块后吸附在视口顶部
      </div>
    </Affix>
    <p class="mt-4 text-sm text-muted-foreground">继续向下滚动体验固钉效果。</p>
  </div>
</template>
`;export{e as default};