var e=`<script setup lang="ts">
import { ref } from 'vue'
import { ConfigProvider, Empty, Select, Statistic, Switch, type DeepPartial, type Locale } from '@/components/ui'

// 文案覆盖开关：on 时经 ConfigProvider 深合并只传要改的键（Empty 的默认描述被替换）
const overrideOn = ref(false)
const customLocale: DeepPartial<Locale> = {
  empty: { description: '自定义空状态文案' },
}

// localeCode 为 BCP47 语言码：影响 Intl 数字格式（不同语言的千分位/小数分隔符不同）与 Calendar 周首日
const langCode = ref('zh-CN')
const langItems = [
  { value: 'zh-CN', label: 'zh-CN 简体中文' },
  { value: 'en-US', label: 'en-US English' },
  { value: 'ja-JP', label: 'ja-JP 日本語' },
  { value: 'ko-KR', label: 'ko-KR 한국어' },
  { value: 'fr-FR', label: 'fr-FR Français' },
]
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <div class="flex flex-wrap items-center gap-6">
      <div class="flex items-center gap-2">
        <Switch v-model="overrideOn" aria-label="语言覆盖开关" />
        <span class="text-sm text-muted-foreground">覆盖 Empty 文案</span>
      </div>
      <Select v-model="langCode" :items="langItems" class="w-48" ariaLabel="切换语言" />
    </div>
    <ConfigProvider :locale="overrideOn ? customLocale : undefined" :locale-code="langCode">
      <div class="mt-4 flex flex-col gap-5">
        <Statistic title="累计访问" :value="1234567.89" :precision="2" />
        <Empty class="min-h-36" />
      </div>
    </ConfigProvider>
    <p class="mt-4 text-xs text-muted-foreground">
      切换语言可看到 Empty 文案跟随内置语言包变化；localeCode 同时影响 Calendar 周首日与 Intl 数字格式（fr-FR 千分位为空格分组）
    </p>
  </div>
</template>
`;export{e as default};