var e=`<script setup lang="ts">
import { ref } from 'vue'
import { ImageViewer, Button } from '@/components/ui'
// 本地示例图（src/assets/images/，无外部网络依赖）；第三项演示对象形态（{ src, alt }）
import demoAnimeStreet from '@/assets/images/demo-anime-street.jpg'
import demoAnimePalace from '@/assets/images/demo-anime-palace.jpg'
import demoAnimeAutumn from '@/assets/images/demo-anime-autumn.jpg'

const open = ref(false)
const images = [demoAnimeStreet, demoAnimePalace, { src: demoAnimeAutumn, alt: '秋日枫林' }]
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Button variant="outline" @click="open = true">多图预览</Button>
    <ImageViewer v-model:open="open" :images="images" />
  </div>
</template>
`;export{e as default};