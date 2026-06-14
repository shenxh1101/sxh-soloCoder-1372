<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Grid, SetUp, Collection, Lock, DocumentCopy, Monitor } from '@element-plus/icons-vue'

const router = useRouter()

const coreFeatures = [
  {
    icon: Grid,
    title: '拖拽式设计器',
    description: '可视化拖拽编排表单布局，所见即所得，零代码即可完成复杂表单设计。',
    tag: '核心功能',
    tagType: '' as const,
  },
  {
    icon: SetUp,
    title: '30+ 组件库',
    description: '内置输入框、选择器、日期、上传、富文本等 30 余种表单组件，覆盖常见业务场景。',
    tag: '丰富生态',
    tagType: 'success' as const,
  },
  {
    icon: Collection,
    title: '逻辑规则引擎',
    description: '支持字段联动、条件显隐、公式计算等动态逻辑，让表单具备业务推理能力。',
    tag: '智能',
    tagType: 'warning' as const,
  },
  {
    icon: Lock,
    title: '权限控制',
    description: '字段级读写权限配置，支持角色、部门维度的细粒度访问控制。',
    tag: '安全',
    tagType: 'danger' as const,
  },
  {
    icon: DocumentCopy,
    title: '版本管理',
    description: '表单 schema 版本化存储，支持历史回溯、差异对比与一键回滚。',
    tag: '可追溯',
    tagType: 'info' as const,
  },
  {
    icon: Monitor,
    title: '多端预览',
    description: '桌面端、平板、手机多设备实时预览，确保表单在各终端的适配表现。',
    tag: '跨端',
    tagType: '' as const,
  },
]

const techStack = [
  { name: 'Vue 3', description: 'Composition API + script setup' },
  { name: 'Vite', description: '极速构建与热更新' },
  { name: 'Pinia', description: '轻量状态管理' },
  { name: 'Element Plus', description: '企业级 UI 组件库' },
]

function goDesigner() {
  router.push('/designer')
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-slate-50 to-white">
    <div class="relative overflow-hidden bg-gradient-to-r from-[#1E40AF] to-[#3B82F6] text-white">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div class="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>
      <div class="relative max-w-5xl mx-auto px-6 py-20 text-center">
        <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">FormFlow 低代码表单设计器</h1>
        <p class="mt-4 text-lg text-blue-100 max-w-2xl mx-auto">
          企业级可视化表单搭建平台，通过拖拽与配置即可快速构建复杂业务表单，告别重复开发
        </p>
        <div class="mt-8 flex justify-center gap-4">
          <el-button type="primary" size="large" round @click="goDesigner">
            开始设计
          </el-button>
          <el-button size="large" round plain class="!text-white !border-white/50 hover:!bg-white/10" @click="router.push('/')">
            返回首页
          </el-button>
        </div>
      </div>
    </div>

    <div class="max-w-6xl mx-auto px-6 py-16">
      <h2 class="text-2xl font-bold text-slate-800 text-center mb-2">核心功能</h2>
      <p class="text-slate-500 text-center mb-12">六大核心能力，覆盖表单全生命周期</p>

      <el-row :gutter="20">
        <el-col v-for="feature in coreFeatures" :key="feature.title" :xs="24" :sm="12" :md="8">
          <el-card shadow="hover" class="mb-5 !rounded-xl hover:!shadow-lg transition-shadow duration-300">
            <div class="flex items-start gap-4">
              <div class="flex-shrink-0 w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center">
                <el-icon :size="22" class="text-[#1E40AF]">
                  <component :is="feature.icon" />
                </el-icon>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 mb-1">
                  <span class="font-semibold text-slate-800">{{ feature.title }}</span>
                  <el-tag :type="feature.tagType" size="small" round>{{ feature.tag }}</el-tag>
                </div>
                <p class="text-sm text-slate-500 leading-relaxed">{{ feature.description }}</p>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <div class="bg-slate-50 py-16">
      <div class="max-w-4xl mx-auto px-6">
        <h2 class="text-2xl font-bold text-slate-800 text-center mb-2">工作流程</h2>
        <p class="text-slate-500 text-center mb-12">三步完成表单从设计到上线</p>

        <el-steps :active="3" finish-status="success" align-center>
          <el-step title="设计表单">
            <template #description>
              <span class="text-slate-500 text-sm">拖拽组件编排布局，配置属性与校验规则</span>
            </template>
            <template #icon>
              <div class="w-10 h-10 rounded-full bg-[#1E40AF] text-white flex items-center justify-center text-lg font-bold">1</div>
            </template>
          </el-step>
          <el-step title="配置逻辑">
            <template #description>
              <span class="text-slate-500 text-sm">设置字段联动、权限规则与数据源绑定</span>
            </template>
            <template #icon>
              <div class="w-10 h-10 rounded-full bg-[#1E40AF] text-white flex items-center justify-center text-lg font-bold">2</div>
            </template>
          </el-step>
          <el-step title="发布上线">
            <template #description>
              <span class="text-slate-500 text-sm">保存版本、分配权限、生成访问链接</span>
            </template>
            <template #icon>
              <div class="w-10 h-10 rounded-full bg-[#1E40AF] text-white flex items-center justify-center text-lg font-bold">3</div>
            </template>
          </el-step>
        </el-steps>
      </div>
    </div>

    <div class="max-w-4xl mx-auto px-6 py-16">
      <h2 class="text-2xl font-bold text-slate-800 text-center mb-2">技术栈</h2>
      <p class="text-slate-500 text-center mb-12">基于现代化前端技术构建，稳定可靠</p>

      <el-descriptions :column="2" border>
        <el-descriptions-item v-for="tech in techStack" :key="tech.name" :label="tech.name">
          <span class="text-slate-600">{{ tech.description }}</span>
        </el-descriptions-item>
      </el-descriptions>
    </div>

    <div class="border-t border-slate-200 bg-white">
      <div class="max-w-5xl mx-auto px-6 py-8 flex items-center justify-between">
        <span class="text-sm text-slate-400">FormFlow - 企业级低代码表单设计器</span>
        <el-button type="primary" @click="goDesigner">
          <el-icon class="mr-1"><Grid /></el-icon>
          进入设计器
        </el-button>
      </div>
    </div>
  </div>
</template>
