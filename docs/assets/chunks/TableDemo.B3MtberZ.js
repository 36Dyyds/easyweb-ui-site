var e=`<script setup lang="ts">
import { DataTable, toast } from '@/components/ui'

interface Member {
  name: string
  role: string
  city: string
  age: number
}

const members: Member[] = [
  { name: '张伟', role: '前端工程师', city: '上海', age: 29 },
  { name: '李娜', role: '产品经理', city: '北京', age: 32 },
  { name: '王强', role: '后端工程师', city: '深圳', age: 27 },
  { name: '刘洋', role: '设计师', city: '杭州', age: 25 },
  { name: '陈静', role: '测试工程师', city: '成都', age: 30 },
  { name: '杨帆', role: '运维工程师', city: '广州', age: 34 },
  { name: '赵敏', role: '算法工程师', city: '南京', age: 28 },
  { name: '孙丽', role: '产品运营', city: '武汉', age: 26 },
]

const cols = [
  { key: 'name', label: '姓名', sortable: true, width: '25%' },
  { key: 'role', label: '职位', sortable: true },
  { key: 'city', label: '城市', sortable: true },
  { key: 'age', label: '年龄', sortable: true, width: '15%' },
]
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <DataTable
      :columns="cols"
      :rows="members"
      :page-size="4"
      :row-key="(r) => r.name"
      empty-text="没有找到匹配的成员"
      @row-click="(r) => toast({ title: \`点击了 \${r.name}\` })"
    />
  </div>
</template>
`;export{e as default};