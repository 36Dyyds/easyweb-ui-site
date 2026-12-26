var e=`<script setup lang="ts">
import { ref } from 'vue'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui'

const activeTab = ref('account')
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Tabs v-model="activeTab">
      <TabsList>
        <TabsTrigger value="account">账户</TabsTrigger>
        <TabsTrigger value="password">密码</TabsTrigger>
        <TabsTrigger value="notify">通知</TabsTrigger>
        <TabsTrigger value="advanced" disabled>高级</TabsTrigger>
      </TabsList>
      <TabsContent value="account" class="pt-3 text-sm text-muted-foreground">账户设置内容区。</TabsContent>
      <TabsContent value="password" class="pt-3 text-sm text-muted-foreground">密码设置内容区。</TabsContent>
      <TabsContent value="notify" class="pt-3 text-sm text-muted-foreground">通知设置内容区。</TabsContent>
      <TabsContent value="advanced" class="pt-3 text-sm text-muted-foreground">高级设置内容区。</TabsContent>
    </Tabs>
  </div>
</template>
`;export{e as default};