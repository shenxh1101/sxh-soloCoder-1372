## 1. 架构设计

```mermaid
graph TB
    subgraph "Presentation Layer 表现层"
        A1["设计器主界面"]
        A2["表单渲染器"]
        A3["预览模拟器"]
        A4["移动端适配"]
    end

    subgraph "Business Logic Layer 业务逻辑层"
        B1["拖拽引擎"]
        B2["逻辑解析器"]
        B3["表单校验器"]
        B4["公式计算引擎"]
        B5["权限控制器"]
        B6["工作流引擎"]
    end

    subgraph "State Management 状态管理层"
        C1["Pinia Store"]
        C2["表单状态管理"]
        C3["组件状态管理"]
        C4["历史记录管理"]
        C5["多标签页管理"]
        C6["缓存管理"]
    end

    subgraph "Data Layer 数据层"
        D1["REST API 客户端"]
        D2["GraphQL 客户端"]
        D3["Mock 数据服务"]
        D4["本地存储 IndexedDB"]
        D5["配置中心"]
    end

    subgraph "External Services 外部服务"
        E1["审批流服务"]
        E2["消息通知服务"]
        E3["第三方系统集成"]
        E4["对象存储服务"]
    end

    A1 --> B1
    A1 --> B2
    A2 --> B3
    A2 --> B4
    A3 --> A2
    A4 --> A2

    B1 --> C2
    B2 --> C2
    B3 --> C3
    B4 --> C3
    B5 --> C6
    B6 --> E1

    C1 --> C2
    C1 --> C3
    C1 --> C4
    C1 --> C5
    C1 --> C6

    C2 --> D1
    C2 --> D2
    C3 --> D3
    C4 --> D4
    C5 --> D4
    C6 --> D5

    D1 --> E3
    D2 --> E3
    D4 --> E4
    B6 --> E2
```

## 2. 技术描述

- **前端框架**: Vue@3.4 + Vite@5.0 + TypeScript@5.4
- **状态管理**: Pinia@2.1 + Pinia Plugin Persistedstate
- **UI 组件库**: Element Plus@2.7 + @element-plus/icons-vue
- **拖拽库**: vuedraggable@4.1 + sortablejs@1.15（底层）
- **富文本编辑器**: @wangeditor/editor@5.1 + @wangeditor/editor-for-vue@5.1
- **代码编辑器**: monaco-editor@0.45 + @monaco-editor/loader@1.4
- **图表可视化**: echarts@5.5 + vue-echarts@6.7
- **表单校验**: async-validator@4.2
- **公式计算**: mathjs@12.4
- **HTTP 客户端**: axios@1.6
- **GraphQL**: @apollo/client@3.9 + graphql@16.8
- **日期处理**: dayjs@1.11
- **工具库**: lodash-es@4.17
- **唯一 ID**: nanoid@5.0
- **样式方案**: SCSS@1.75 + CSS 变量 + BEM 命名规范
- **代码规范**: ESLint@8.57 + Prettier@3.2 + Stylelint@16.2
- **提交规范**: Husky@9.0 + lint-staged@15.2 + commitlint@19.0
- **测试框架**: Vitest@1.4 + @vue/test-utils@2.4
- **构建优化**: rollup-plugin-visualizer + terser

## 3. 目录结构

```
├── src/
│   ├── api/                    # API 接口层
│   │   ├── modules/            # 业务模块接口
│   │   │   ├── form.ts         # 表单相关接口
│   │   │   ├── datasource.ts   # 数据源接口
│   │   │   ├── workflow.ts     # 工作流接口
│   │   │   └── permission.ts   # 权限接口
│   │   ├── request.ts          # Axios 封装
│   │   └── graphql.ts          # GraphQL 客户端
│   ├── assets/                 # 静态资源
│   │   ├── icons/              # 图标资源
│   │   ├── images/             # 图片资源
│   │   └── styles/             # 全局样式
│   ├── components/             # 通用组件
│   │   ├── common/             # 基础通用组件
│   │   ├── business/           # 业务组件
│   │   └── layout/             # 布局组件
│   ├── config/                 # 配置文件
│   │   ├── component.config.ts # 组件配置
│   │   ├── datasource.config.ts # 数据源配置
│   │   └── permission.config.ts # 权限配置
│   ├── composables/            # 组合式函数
│   │   ├── useDragger.ts       # 拖拽逻辑
│   │   ├── useFormSchema.ts    # 表单 Schema
│   │   ├── useLogicEngine.ts   # 逻辑引擎
│   │   ├── usePermission.ts    # 权限控制
│   │   └── useHistory.ts       # 历史记录
│   ├── directives/             # 自定义指令
│   │   ├── permission.ts       # 权限指令
│   │   └── drag.ts             # 拖拽指令
│   ├── enums/                  # 枚举定义
│   │   ├── component.ts        # 组件类型枚举
│   │   ├── form.ts             # 表单状态枚举
│   │   └── permission.ts       # 权限枚举
│   ├── layouts/                # 页面布局
│   │   ├── DefaultLayout.vue   # 默认布局
│   │   ├── DesignerLayout.vue  # 设计器布局
│   │   └── PreviewLayout.vue   # 预览布局
│   ├── router/                 # 路由配置
│   │   ├── index.ts            # 路由入口
│   │   └── modules/            # 路由模块
│   ├── stores/                 # Pinia 状态管理
│   │   ├── modules/
│   │   │   ├── designer.ts     # 设计器状态
│   │   │   ├── form.ts         # 表单状态
│   │   │   ├── component.ts    # 组件状态
│   │   │   ├── datasource.ts   # 数据源状态
│   │   │   ├── workflow.ts     # 工作流状态
│   │   │   ├── permission.ts   # 权限状态
│   │   │   └── tabs.ts         # 多标签页状态
│   │   └── index.ts            # Store 入口
│   ├── types/                  # TypeScript 类型定义
│   │   ├── component.ts        # 组件类型
│   │   ├── form.ts             # 表单类型
│   │   ├── schema.ts           # Schema 类型
│   │   └── api.ts              # API 类型
│   ├── utils/                  # 工具函数
│   │   ├── schema.ts           # Schema 工具
│   │   ├── expression.ts       # 表达式解析
│   │   ├── storage.ts          # 存储工具
│   │   └── common.ts           # 通用工具
│   ├── views/                  # 页面视图
│   │   ├── home/               # 首页
│   │   ├── designer/           # 设计器
│   │   │   ├── components/     # 设计器子组件
│   │   │   │   ├── ComponentPanel.vue    # 组件面板
│   │   │   │   ├── DesignCanvas.vue      # 设计画布
│   │   │   │   ├── PropertyPanel.vue     # 属性面板
│   │   │   │   ├── Toolbar.vue           # 顶部工具栏
│   │   │   │   ├── StatusBar.vue         # 底部状态栏
│   │   │   │   └── LogicEditor.vue       # 逻辑编辑器
│   │   │   └── index.vue
│   │   ├── preview/            # 预览页
│   │   ├── datasource/         # 数据源管理
│   │   ├── workflow/           # 工作流设计
│   │   └── permission/         # 权限配置
│   ├── widgets/                # 表单组件库
│   │   ├── basic/              # 基础组件
│   │   │   ├── Input.vue       # 输入框
│   │   │   ├── InputNumber.vue # 数字输入框
│   │   │   ├── Select.vue      # 下拉选择
│   │   │   ├── Radio.vue       # 单选框组
│   │   │   ├── Checkbox.vue    # 多选框组
│   │   │   ├── Switch.vue      # 开关
│   │   │   ├── Textarea.vue    # 文本域
│   │   │   ├── Rate.vue        # 评分
│   │   │   └── Slider.vue      # 滑块
│   │   ├── advanced/           # 高级组件
│   │   │   ├── Cascader.vue    # 级联选择
│   │   │   ├── DatePicker.vue  # 日期选择
│   │   │   ├── TimePicker.vue  # 时间选择
│   │   │   ├── DateTimePicker.vue # 日期时间
│   │   │   ├── Upload.vue      # 文件上传
│   │   │   ├── RichText.vue    # 富文本
│   │   │   ├── Editor.vue      # 代码编辑器
│   │   │   ├── Signature.vue   # 签名
│   │   │   └── Location.vue    # 位置选择
│   │   ├── layout/             # 布局组件
│   │   │   ├── Grid.vue        # 栅格布局
│   │   │   ├── Tabs.vue        # 标签页
│   │   │   ├── Collapse.vue    # 折叠面板
│   │   │   ├── Card.vue        # 卡片
│   │   │   ├── Divider.vue     # 分割线
│   │   │   └── Spacer.vue      # 间距
│   │   ├── business/           # 业务组件
│   │   │   ├── SubForm.vue     # 子表单
│   │   │   ├── DynamicTable.vue # 动态表格
│   │   │   ├── UserSelect.vue  # 用户选择
│   │   │   ├── OrgSelect.vue   # 部门选择
│   │   │   └── Address.vue     # 地址选择
│   │   └── display/            # 展示组件
│   │       ├── Text.vue        # 静态文本
│   │       ├── Html.vue        # HTML 渲染
│   │       ├── Image.vue       # 图片展示
│   │       └── Chart.vue       # 图表
│   ├── engine/                 # 核心引擎
│   │   ├── Renderer.vue        # 表单渲染器
│   │   ├── FormRenderer.vue    # 表单渲染组件
│   │   ├── ComponentFactory.ts # 组件工厂
│   │   ├── SchemaParser.ts     # Schema 解析器
│   │   ├── LogicEngine.ts      # 逻辑引擎
│   │   ├── FormulaEngine.ts    # 公式引擎
│   │   └── Validator.ts        # 校验器
│   ├── App.vue                 # 根组件
│   └── main.ts                 # 入口文件
├── public/                     # 公共资源
├── mock/                       # Mock 数据
├── tests/                      # 测试文件
├── .husky/                     # Git Hooks
├── .eslintrc.cjs               # ESLint 配置
├── .prettierrc.cjs             # Prettier 配置
├── vite.config.ts              # Vite 配置
├── tsconfig.json               # TypeScript 配置
├── package.json                # 项目依赖
└── index.html                  # HTML 入口
```

## 4. 路由定义

| 路由路径 | 页面名称 | 权限要求 | 说明 |
|----------|----------|----------|------|
| `/` | 首页 | 已登录用户 | 表单列表、模板市场、快捷操作 |
| `/designer/new` | 新建表单 | 表单开发者/管理员 | 空白表单设计器 |
| `/designer/:formId` | 编辑表单 | 表单开发者/管理员 | 已有表单设计器 |
| `/designer/template/:templateId` | 从模板创建 | 表单开发者/管理员 | 基于模板创建设计器 |
| `/preview/:formId` | 表单预览 | 表单开发者/管理员 | 多端表单预览 |
| `/preview/:formId/pc` | PC 端预览 | 表单开发者/管理员 | PC 端模拟预览 |
| `/preview/:formId/tablet` | 平板预览 | 表单开发者/管理员 | 平板端模拟预览 |
| `/preview/:formId/mobile` | 手机预览 | 表单开发者/管理员 | 手机端模拟预览 |
| `/form/:formId` | 表单填报 | 根据表单权限 | 正式表单填报页面 |
| `/datasource` | 数据源管理 | 表单管理员 | 数据源列表和配置 |
| `/datasource/new` | 新建数据源 | 表单管理员 | 数据源创建页面 |
| `/datasource/:id/edit` | 编辑数据源 | 表单管理员 | 数据源编辑页面 |
| `/workflow` | 工作流列表 | 表单管理员 | 工作流模板列表 |
| `/workflow/design/:formId` | 工作流设计 | 表单管理员 | 工作流画布设计 |
| `/permission` | 权限配置 | 系统管理员 | 全局权限配置 |
| `/permission/form/:formId` | 表单权限 | 表单管理员 | 单表单权限配置 |
| `/forms` | 我的表单 | 已登录用户 | 用户创建的表单列表 |
| `/forms/shared` | 共享表单 | 已登录用户 | 共享给用户的表单 |
| `/forms/recycle` | 回收站 | 已登录用户 | 已删除的表单 |
| `/versions/:formId` | 版本管理 | 表单开发者/管理员 | 版本历史和对比 |
| `/approval` | 审批中心 | 审批人员 | 发布审批列表 |
| `/approval/:id` | 审批详情 | 审批人员 | 单个审批详情 |

## 5. 核心数据模型

### 5.1 表单 Schema 数据结构

```typescript
interface FormSchema {
  id: string;
  name: string;
  description?: string;
  version: string;
  status: 'draft' | 'pending' | 'published' | 'archived';
  creator: string;
  createdAt: number;
  updatedAt: number;
  settings: FormSettings;
  components: ComponentSchema[];
  logic: LogicRule[];
  datasources: DatasourceBinding[];
  workflow: WorkflowConfig;
  permissions: PermissionConfig;
}

interface ComponentSchema {
  id: string;
  type: ComponentType;
  label: string;
  field: string;
  placeholder?: string;
  defaultValue?: any;
  required: boolean;
  disabled: boolean;
  hidden: boolean;
  width?: number | string;
  span?: number;
  props: Record<string, any>;
  style?: Record<string, any>;
  rules: ValidationRule[];
  events?: EventConfig[];
  children?: ComponentSchema[];
}

interface FormSettings {
  layout: 'horizontal' | 'vertical' | 'inline';
  labelWidth: number;
  labelPosition: 'left' | 'right' | 'top';
  size: 'large' | 'default' | 'small';
  showLabel: boolean;
  showErrorMessage: boolean;
  validateOnRuleChange: boolean;
  hideRequiredAsterisk: boolean;
  labelSuffix: string;
  scrollToError: boolean;
  responsive: {
    enabled: boolean;
    breakpoints: {
      pc: number;
      tablet: number;
      mobile: number;
    };
  };
}

interface LogicRule {
  id: string;
  name: string;
  type: 'visibility' | 'required' | 'disabled' | 'value' | 'validation';
  enabled: boolean;
  priority: number;
  condition: LogicCondition;
  actions: LogicAction[];
}

interface LogicCondition {
  type: 'and' | 'or';
  conditions: Array<{
    field: string;
    operator: '==' | '!=' | '>' | '<' | '>=' | '<=' | 'contains' | 'not_contains' | 'empty' | 'not_empty';
    value: any;
  } | LogicCondition>;
}

interface LogicAction {
  type: 'show' | 'hide' | 'enable' | 'disable' | 'set_value' | 'calculate' | 'set_required' | 'set_optional';
  targetFields: string[];
  value?: any;
  formula?: string;
}
```

### 5.2 数据源配置

```typescript
interface DatasourceConfig {
  id: string;
  name: string;
  type: 'rest' | 'graphql' | 'sql' | 'mock';
  status: 'active' | 'inactive' | 'error';
  config: {
    rest?: RestConfig;
    graphql?: GraphQLConfig;
    sql?: SqlConfig;
    mock?: MockConfig;
  };
  fields: DatasourceField[];
  createdAt: number;
  updatedAt: number;
}

interface RestConfig {
  baseUrl: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers: Record<string, string>;
  params: Record<string, any>;
  body?: any;
  timeout: number;
  authentication?: {
    type: 'none' | 'basic' | 'bearer' | 'apikey' | 'oauth2';
    config: Record<string, any>;
  };
}

interface FieldMapping {
  sourceField: string;
  targetField: string;
  transform?: string;
}
```

### 5.3 权限配置

```typescript
interface PermissionConfig {
  formId: string;
  roles: RolePermission[];
  fieldPermissions: FieldPermission[];
  dataPermissions: DataPermission[];
}

interface RolePermission {
  roleId: string;
  roleName: string;
  permissions: ('create' | 'read' | 'update' | 'delete' | 'submit' | 'export' | 'import')[];
}

interface FieldPermission {
  fieldId: string;
  fieldName: string;
  rolePermissions: Array<{
    roleId: string;
    permission: 'hidden' | 'read' | 'write';
  }>;
}
```

### 5.4 版本控制

```typescript
interface FormVersion {
  id: string;
  formId: string;
  version: string;
  name: string;
  description?: string;
  schema: FormSchema;
  createdBy: string;
  createdAt: number;
  status: 'draft' | 'pending' | 'published' | 'archived';
  changeLog: string[];
  isCurrent: boolean;
}

interface PublishRequest {
  id: string;
  formId: string;
  versionId: string;
  version: string;
  title: string;
  description?: string;
  submitter: string;
  submittedAt: number;
  status: 'pending' | 'approved' | 'rejected';
  approvers: string[];
  approvalHistory: ApprovalRecord[];
  targetEnv: 'dev' | 'test' | 'prod';
}
```

### 5.5 工作流配置

```typescript
interface WorkflowConfig {
  id: string;
  formId: string;
  name: string;
  enabled: boolean;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  triggers: WorkflowTrigger[];
}

interface WorkflowNode {
  id: string;
  type: 'start' | 'end' | 'approval' | 'condition' | 'notification' | 'webhook' | 'parallel';
  name: string;
  config: Record<string, any>;
  position: { x: number; y: number };
}

interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  condition?: string;
  label?: string;
}

interface WorkflowTrigger {
  type: 'on_submit' | 'on_approved' | 'on_rejected' | 'on_field_change';
  config: Record<string, any>;
  actions: WorkflowAction[];
}

interface WorkflowAction {
  type: 'notification' | 'webhook' | 'sync_data' | 'custom_script';
  config: Record<string, any>;
}
```

## 6. 性能优化策略

### 6.1 渲染性能

- **虚拟滚动**：组件列表、表单列表使用虚拟滚动，只渲染可视区域
- **组件懒加载**：使用 `defineAsyncComponent` 异步加载复杂组件
- **Memo 优化**：使用 `v-memo` 和 `computed` 缓存计算结果
- **批量更新**：使用 `nextTick` 和 `requestAnimationFrame` 批量更新 DOM
- **避免不必要的渲染**：合理使用 `watch` 选项的 `immediate` 和 `deep`

### 6.2 状态管理

- **状态分片**：Pinia 按模块拆分，避免单一 Store 过大
- **按需持久化**：只持久化必要状态，使用 IndexedDB 存储大对象
- **防抖/节流**：频繁操作（如拖拽、输入）使用防抖节流
- **缓存策略**：组件配置、Schema 解析结果使用 LRU 缓存

### 6.3 多标签页支持

- **标签页隔离**：每个标签页独立的 Store 实例
- **内存管理**：标签页关闭时清理状态和事件监听
- **懒加载标签**：非活动标签页延迟加载内容
- **状态快照**：标签页切换时保存/恢复滚动位置和选中状态

### 6.4 构建优化

- **代码分割**：按路由和功能模块分割代码
- **Tree Shaking**：确保只打包使用到的代码
- **按需引入**：Element Plus、ECharts 等库按需引入
- **CDN 加速**：静态资源和第三方库使用 CDN
- **Gzip 压缩**：开启构建时 Gzip 压缩

## 7. 状态管理 Store 划分

| Store 名称 | 职责范围 | 持久化 | 多标签页隔离 |
|------------|----------|--------|--------------|
| `designer` | 设计器全局状态（当前选中、历史记录、缩放） | 否 | 是 |
| `form` | 表单 Schema 数据、组件树结构 | 是（IndexedDB） | 是 |
| `component` | 组件配置、组件库元数据 | 是（localStorage） | 否 |
| `datasource` | 数据源列表、连接状态、测试结果 | 是 | 是 |
| `workflow` | 工作流节点、连线、配置 | 是 | 是 |
| `permission` | 权限配置、角色列表、权限矩阵 | 是 | 否 |
| `tabs` | 标签页列表、当前激活标签、标签状态 | 是 | 否 |
| `user` | 用户信息、登录状态、角色权限 | 是 | 否 |
| `app` | 全局主题、语言、布局配置 | 是 | 否 |

## 8. API 接口定义

### 8.1 表单相关接口

```typescript
// 获取表单列表
GET /api/forms?page=1&pageSize=20&status=draft
Response: {
  list: FormSchema[],
  total: number,
  page: number,
  pageSize: number
}

// 创建表单
POST /api/forms
Body: { name: string, description?: string, templateId?: string }
Response: FormSchema

// 更新表单
PUT /api/forms/:id
Body: Partial<FormSchema>
Response: FormSchema

// 删除表单
DELETE /api/forms/:id
Response: { success: boolean }

// 保存表单 Schema
POST /api/forms/:id/schema
Body: FormSchema
Response: { success: boolean, version: string }

// 获取表单 Schema
GET /api/forms/:id/schema?version=latest
Response: FormSchema
```

### 8.2 版本管理接口

```typescript
// 获取版本列表
GET /api/forms/:id/versions
Response: FormVersion[]

// 创建版本
POST /api/forms/:id/versions
Body: { name: string, description?: string, changeLog: string[] }
Response: FormVersion

// 版本对比
GET /api/forms/:id/versions/compare?from=v1.0&to=v1.1
Response: { diffs: SchemaDiff[] }

// 版本回滚
POST /api/forms/:id/versions/:versionId/rollback
Response: { success: boolean, newVersion: string }

// 提交发布
POST /api/forms/:id/publish
Body: { versionId: string, targetEnv: 'dev' | 'test' | 'prod', description?: string }
Response: PublishRequest
```

### 8.3 数据源接口

```typescript
// 测试连接
POST /api/datasources/test
Body: DatasourceConfig
Response: { success: boolean, message?: string, latency?: number }

// 获取数据
POST /api/datasources/:id/fetch
Body: { params?: Record<string, any> }
Response: { data: any, total?: number }
```

## 9. 安全策略

- **XSS 防护**：使用 Vue 模板自动转义，富文本使用 DOMPurify 过滤
- **CSRF 防护**：请求携带 CSRF Token，验证 Referer
- **SQL 注入**：SQL 数据源使用参数化查询，禁止拼接 SQL
- **权限校验**：前后端双重权限校验，字段级权限控制
- **敏感数据**：密码、密钥加密存储，接口传输加密
- **接口限流**：防止恶意请求，保护后端服务
