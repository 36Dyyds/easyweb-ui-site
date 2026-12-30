var e=`<script setup lang="ts">
import { Button, Form, FormField, Input, toast } from '@/components/ui'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'

const formSchema = toTypedSchema(
  z.object({
    email: z.email({ error: '请输入合法的邮箱地址' }),
    // error 覆盖空值（undefined）的类型错误，避免漏出 zod 英文原始文案（质量排查第三轮 M5）；
    // min 的文案独立生效，非空校验行为不变
    password: z.string({ error: '请输入密码' }).min(6, '密码至少 6 位'),
  })
)

function onFormSubmit(values: Record<string, unknown>) {
  toast({ title: '登录成功', description: \`欢迎回来，\${String(values.email)}\`, variant: 'success' })
}
<\/script>

<template>
  <div class="rounded-xl border border-border p-6">
    <Form :validation-schema="formSchema" class="max-w-sm" @submit="onFormSubmit">
      <FormField name="email" label="邮箱" required>
        <template #default="{ field, handleChange, handleBlur }">
          <!-- 错误红边框由 Input 读取 FormField 注入的 invalid 自动输出，无需手搓 class -->
          <Input
            v-bind="field"
            :model-value="field.value"
            placeholder="you@example.com"
            @update:model-value="handleChange"
            @blur="handleBlur"
          />
        </template>
      </FormField>
      <FormField name="password" label="密码" required>
        <template #default="{ field, handleChange, handleBlur }">
          <Input
            v-bind="field"
            :model-value="field.value"
            type="password"
            placeholder="至少 6 位"
            @update:model-value="handleChange"
            @blur="handleBlur"
          />
        </template>
      </FormField>
      <Button type="submit" class="w-full">登录</Button>
    </Form>
  </div>
</template>
`;export{e as default};