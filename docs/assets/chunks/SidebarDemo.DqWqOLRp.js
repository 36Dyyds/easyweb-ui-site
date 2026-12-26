var e=`<script setup lang="ts">
import { ref } from 'vue'
import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui'
import { Home, Folder, Users, BarChart3 } from '@lucide/vue'

const open = ref(typeof window !== 'undefined' && window.innerWidth >= 640)
const active = ref('概览')
const menu = [
  { label: '概览', icon: Home },
  { label: '项目', icon: Folder },
  { label: '成员', icon: Users },
  { label: '报表', icon: BarChart3 },
]
<\/script>

<template>
  <SidebarProvider v-model:open="open" class="h-80 overflow-hidden rounded-xl border border-border bg-background">
    <Sidebar>
      <SidebarHeader>
        <span class="flex items-center gap-2 text-sm font-semibold">easyweb 控制台</span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>工作区</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem v-for="m in menu" :key="m.label">
              <SidebarMenuButton :active="active === m.label" @click="active = m.label">
                <component :is="m.icon" class="size-4" />{{ m.label }}
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter class="text-xs text-muted-foreground">EasyWeb UI v0.1.0</SidebarFooter>
    </Sidebar>
    <div class="flex min-w-0 flex-1 flex-col">
      <div class="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3">
        <SidebarTrigger />
        <span class="text-sm">当前模块：{{ active }}</span>
      </div>
      <div class="flex flex-1 items-center justify-center text-sm text-muted-foreground">主内容区</div>
    </div>
  </SidebarProvider>
</template>
`;export{e as default};