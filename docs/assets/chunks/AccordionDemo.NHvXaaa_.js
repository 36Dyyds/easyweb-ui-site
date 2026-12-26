var e=`<script setup lang="ts">
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui'
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Accordion type="single" collapsible>
      <AccordionItem value="q1">
        <AccordionTrigger>是否可以商用？</AccordionTrigger>
        <AccordionContent>可以。组件源码复制进你的项目，无任何许可限制。</AccordionContent>
      </AccordionItem>
      <AccordionItem value="q2">
        <AccordionTrigger>支持暗色模式吗？</AccordionTrigger>
        <AccordionContent>支持。全部颜色由设计令牌驱动，切换根元素 dark 类即可。</AccordionContent>
      </AccordionItem>
      <AccordionItem value="q3">
        <AccordionTrigger>键盘可达吗？</AccordionTrigger>
        <AccordionContent>可达。方向键、Esc、焦点管理开箱即用。</AccordionContent>
      </AccordionItem>
    </Accordion>
  </div>
</template>
`;export{e as default};