var e=`<script setup lang="ts">
import { ref } from 'vue'
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from '@/components/ui'

const nav = ref<string | undefined>(undefined)
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <NavigationMenu v-model="nav">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>组件文档</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div class="grid gap-1">
              <NavigationMenuLink href="#">
                <p class="text-sm font-medium">设计令牌</p>
                <p class="text-sm text-muted-foreground">oklch 色彩体系与语义变量。</p>
              </NavigationMenuLink>
              <NavigationMenuLink href="#">
                <p class="text-sm font-medium">CVA 变体</p>
                <p class="text-sm text-muted-foreground">样式与逻辑分离的变体体系。</p>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" class="rounded-md px-3 py-2 text-sm font-medium hover:bg-accent">
            更新日志
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  </div>
</template>
`;export{e as default};