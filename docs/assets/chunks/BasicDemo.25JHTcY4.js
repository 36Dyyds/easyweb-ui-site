var e=`<script setup lang="ts">
import { Statistic } from '@/components/ui'
<\/script>

<template>
  <div class="flex flex-wrap items-center gap-x-10 gap-y-6 rounded-xl border border-border p-6">
    <Statistic title="总访问量" :value="98421" suffix="次" />
    <Statistic title="销售额" :value="38256.5" prefix="¥" :precision="2" />
    <Statistic title="环比增长" :value="12.6" suffix="%" :precision="1" />
  </div>
</template>
`;export{e as default};