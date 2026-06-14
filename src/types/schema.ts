/**
 * Schema 类型定义
 * 包含表单 Schema、表单设置、逻辑规则、逻辑条件、逻辑动作等接口
 */

import type { ComponentSchema } from './component'
import type {
  FormStatus,
  VersionStatus,
  PublishEnvironment,
} from '../enums/form'

/**
 * 逻辑操作符
 */
export type LogicOperator =
  | '=='
  | '!='
  | '>'
  | '>='
  | '<'
  | '<='
  | 'in'
  | 'notIn'
  | 'contains'
  | 'notContains'
  | 'startsWith'
  | 'endsWith'
  | 'isEmpty'
  | 'isNotEmpty'
  | 'between'
  | 'regexp'

/**
 * 逻辑连接符
 */
export type LogicConnector = 'AND' | 'OR'

/**
 * 逻辑动作类型
 */
export type LogicActionType =
  | 'show'
  | 'hide'
  | 'enable'
  | 'disable'
  | 'required'
  | 'optional'
  | 'setvalue'
  | 'calculate'
  | 'validate'
  | 'clear'
  | 'jump'
  | 'submit'
  | 'custom'

/**
 * 逻辑条件接口
 */
export interface LogicCondition {
  /** 条件唯一标识 */
  id: string
  /** 字段名 */
  field: string
  /** 操作符 */
  operator: LogicOperator
  /** 比较值 */
  value: unknown
  /** 条件连接符（与下一个条件的关系） */
  connector?: LogicConnector
  /** 子条件组（用于复杂逻辑） */
  children?: LogicCondition[]
}

/**
 * 逻辑动作接口
 */
export interface LogicAction {
  /** 动作唯一标识 */
  id: string
  /** 动作类型 */
  type: LogicActionType
  /** 目标字段（影响哪个字段） */
  targetField?: string
  /** 目标字段数组 */
  targetFields?: string[]
  /** 动作值 */
  value?: unknown
  /** 计算公式 */
  formula?: string
  /** 自定义脚本 */
  script?: string
  /** 跳转链接 */
  jumpUrl?: string
  /** 跳转方式 */
  jumpType?: 'internal' | 'external' | 'form'
  /** 目标表单ID（跳转到其他表单时使用） */
  targetFormId?: string
  /** 执行条件（在执行动作前需要满足的条件） */
  executionCondition?: LogicCondition[]
  /** 执行条件连接符 */
  executionConnector?: LogicConnector
}

/**
 * 逻辑规则接口
 */
export interface LogicRule {
  /** 规则唯一标识 */
  id: string
  /** 规则名称 */
  name: string
  /** 规则描述 */
  description?: string
  /** 是否启用 */
  enabled: boolean
  /** 触发时机 */
  trigger: 'change' | 'blur' | 'submit' | 'load' | 'custom'
  /** 触发字段（监听哪些字段的变化） */
  triggerFields?: string[]
  /** 条件列表 */
  conditions: LogicCondition[]
  /** 条件连接符 */
  conditionConnector: LogicConnector
  /** 满足条件时执行的动作 */
  actions: LogicAction[]
  /** 不满足条件时执行的动作 */
  elseActions?: LogicAction[]
  /** 优先级（数字越小优先级越高） */
  priority: number
  /** 停止后续规则执行 */
  stopPropagation?: boolean
}

/**
 * 表单布局配置
 */
export interface FormLayoutConfig {
  /** 布局方式 */
  layout: 'horizontal' | 'vertical' | 'inline'
  /** 标签宽度 */
  labelWidth: string
  /** 标签位置 */
  labelPosition: 'left' | 'right' | 'top'
  /** 列数 */
  columns: number
  /** 栅格间距 */
  gutter: number
  /** 是否显示必填星号 */
  showRequiredAsterisk: boolean
  /** 是否显示标签冒号 */
  showLabelColon: boolean
  /** 是否显示错误信息 */
  showErrorMessage: boolean
  /** 尺寸 */
  size: 'large' | 'default' | 'small'
  /** 是否禁用 */
  disabled: boolean
  /** 是否可清空 */
  clearable: boolean
}

/**
 * 表单按钮配置
 */
export interface FormButtonConfig {
  /** 提交按钮文本 */
  submitText: string
  /** 重置按钮文本 */
  resetText: string
  /** 保存草稿按钮文本 */
  saveDraftText: string
  /** 打印按钮文本 */
  printText: string
  /** 是否显示提交按钮 */
  showSubmit: boolean
  /** 是否显示重置按钮 */
  showReset: boolean
  /** 是否显示保存草稿按钮 */
  showSaveDraft: boolean
  /** 是否显示打印按钮 */
  showPrint: boolean
  /** 提交后跳转地址 */
  submitJumpUrl?: string
  /** 提交后跳转延迟（毫秒） */
  submitJumpDelay?: number
  /** 提交成功提示 */
  submitSuccessMessage?: string
  /** 自定义按钮列表 */
  customButtons?: CustomButtonConfig[]
}

/**
 * 自定义按钮配置
 */
export interface CustomButtonConfig {
  /** 按钮唯一标识 */
  id: string
  /** 按钮文本 */
  text: string
  /** 按钮类型 */
  type: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'default'
  /** 按钮大小 */
  size: 'large' | 'default' | 'small'
  /** 按钮图标 */
  icon?: string
  /** 是否禁用 */
  disabled?: boolean
  /** 是否显示加载状态 */
  loading?: boolean
  /** 是否为圆角 */
  round?: boolean
  /** 是否为圆形 */
  circle?: boolean
  /** 点击事件脚本 */
  onClickScript?: string
  /** 按钮位置 */
  position: 'left' | 'center' | 'right'
  /** 排序 */
  sort: number
}

/**
 * 表单样式配置
 */
export interface FormStyleConfig {
  /** 主题色 */
  themeColor: string
  /** 背景色 */
  backgroundColor: string
  /** 卡片背景色 */
  cardBackgroundColor: string
  /** 表单宽度 */
  formWidth: string
  /** 表单最大宽度 */
  formMaxWidth: string
  /** 表单外边距 */
  formMargin: string
  /** 表单内边距 */
  formPadding: string
  /** 组件间距 */
  itemSpacing: string
  /** 标题样式 */
  titleStyle: {
    /** 标题字体大小 */
    fontSize: string
    /** 标题字体粗细 */
    fontWeight: string
    /** 标题颜色 */
    color: string
    /** 标题对齐方式 */
    textAlign: 'left' | 'center' | 'right'
    /** 标题边距 */
    margin: string
  }
  /** 标签样式 */
  labelStyle: {
    /** 标签字体大小 */
    fontSize: string
    /** 标签字体粗细 */
    fontWeight: string
    /** 标签颜色 */
    color: string
  }
  /** 组件边框圆角 */
  borderRadius: string
  /** 阴影效果 */
  boxShadow: string
  /** 自定义CSS */
  customCss?: string
}

/**
 * 表单数据联动配置
 */
export interface FormDataLinkConfig {
  /** 是否启用数据联动 */
  enabled: boolean
  /** 数据联动规则列表 */
  rules: LogicRule[]
  /** 级联触发深度 */
  cascadeDepth: number
  /** 是否防抖 */
  debounce: boolean
  /** 防抖延迟（毫秒） */
  debounceDelay: number
}

/**
 * 表单验证配置
 */
export interface FormValidationConfig {
  /** 验证触发时机 */
  validateTrigger: 'blur' | 'change' | 'submit'
  /** 是否实时验证 */
  realTimeValidation: boolean
  /** 提交前验证 */
  validateBeforeSubmit: boolean
  /** 滚动到第一个错误 */
  scrollToFirstError: boolean
  /** 自定义验证器 */
  customValidators?: CustomValidatorConfig[]
}

/**
 * 自定义验证器配置
 */
export interface CustomValidatorConfig {
  /** 验证器名称 */
  name: string
  /** 验证器描述 */
  description?: string
  /** 验证函数脚本 */
  validatorScript: string
  /** 错误信息 */
  errorMessage: string
}

/**
 * 表单工作流配置
 */
export interface FormWorkflowConfig {
  /** 是否启用工作流 */
  enabled: boolean
  /** 工作流ID */
  workflowId?: string
  /** 工作流名称 */
  workflowName?: string
  /** 工作流节点配置 */
  nodes?: WorkflowNodeConfig[]
  /** 工作流连线配置 */
  edges?: WorkflowEdgeConfig[]
}

/**
 * 工作流节点配置
 */
export interface WorkflowNodeConfig {
  /** 节点ID */
  id: string
  /** 节点名称 */
  name: string
  /** 节点类型 */
  type: 'start' | 'end' | 'approve' | 'condition' | 'parallel' | 'custom'
  /** 节点配置 */
  config: {
    /** 审批人 */
    approvers?: string[]
    /** 审批类型 */
    approveType?: 'single' | 'all' | 'any' | 'sequential'
    /** 条件表达式 */
    condition?: string
    /** 超时时间（小时） */
    timeout?: number
    /** 超时处理方式 */
    timeoutAction?: 'pass' | 'reject' | 'notify'
    /** 是否可撤回 */
    recallable?: boolean
    /** 是否可转交 */
    transferable?: boolean
    /** 是否可加签 */
    addSignable?: boolean
    /** 自动通过条件 */
    autoPassCondition?: string
  }
}

/**
 * 工作流连线配置
 */
export interface WorkflowEdgeConfig {
  /** 连线ID */
  id: string
  /** 起始节点ID */
  source: string
  /** 目标节点ID */
  target: string
  /** 连线标签 */
  label?: string
  /** 连线条件 */
  condition?: string
}

/**
 * 表单权限配置
 */
export interface FormPermissionConfig {
  /** 谁可以创建 */
  createPermissions: PermissionConfig
  /** 谁可以查看 */
  viewPermissions: PermissionConfig
  /** 谁可以编辑 */
  editPermissions: PermissionConfig
  /** 谁可以删除 */
  deletePermissions: PermissionConfig
  /** 谁可以导出 */
  exportPermissions: PermissionConfig
  /** 字段权限控制 */
  fieldPermissions?: FieldPermissionConfig[]
}

/**
 * 权限配置
 */
export interface PermissionConfig {
  /** 权限类型 */
  type: 'all' | 'specific' | 'role' | 'dept' | 'user' | 'custom'
  /** 权限值列表 */
  values?: string[]
  /** 自定义权限表达式 */
  customExpression?: string
}

/**
 * 字段权限配置
 */
export interface FieldPermissionConfig {
  /** 字段名 */
  field: string
  /** 权限类型 */
  permission: 'editable' | 'readonly' | 'hidden'
  /** 权限条件 */
  condition?: LogicCondition[]
  /** 条件连接符 */
  conditionConnector?: LogicConnector
}

/**
 * 表单设置接口
 */
export interface FormSettings {
  /** 表单名称 */
  formName: string
  /** 表单描述 */
  formDescription?: string
  /** 表单图标 */
  formIcon?: string
  /** 表单分类 */
  formCategory?: string
  /** 表单标签 */
  formTags?: string[]
  /** 布局配置 */
  layoutConfig: FormLayoutConfig
  /** 按钮配置 */
  buttonConfig: FormButtonConfig
  /** 样式配置 */
  styleConfig: FormStyleConfig
  /** 数据联动配置 */
  dataLinkConfig: FormDataLinkConfig
  /** 验证配置 */
  validationConfig: FormValidationConfig
  /** 工作流配置 */
  workflowConfig: FormWorkflowConfig
  /** 权限配置 */
  permissionConfig: FormPermissionConfig
  /** 表单版本 */
  version: string
  /** 版本描述 */
  versionDescription?: string
  /** 表单状态 */
  status: FormStatus
  /** 版本状态 */
  versionStatus: VersionStatus
  /** 发布环境 */
  publishEnvironment: PublishEnvironment
  /** 是否启用版本控制 */
  versionControlEnabled: boolean
  /** 是否支持草稿 */
  draftEnabled: boolean
  /** 是否支持打印 */
  printEnabled: boolean
  /** 是否支持导出 */
  exportEnabled: boolean
  /** 表单水印 */
  watermark?: WatermarkConfig
  /** 表单有效期 */
  validityPeriod?: ValidityPeriodConfig
  /** 填写次数限制 */
  submissionLimit?: SubmissionLimitConfig
  /** 数据保存位置 */
  dataStorage?: DataStorageConfig
  /** 表单回调配置 */
  callbacks?: FormCallbackConfig
  /** 扩展配置 */
  extensions?: Record<string, unknown>
}

/**
 * 水印配置
 */
export interface WatermarkConfig {
  /** 是否启用水印 */
  enabled: boolean
  /** 水印内容 */
  content: string
  /** 水印字体大小 */
  fontSize: number
  /** 水印颜色 */
  color: string
  /** 水印透明度 */
  opacity: number
  /** 水印旋转角度 */
  rotate: number
  /** 水印间距 */
  gap: number
  /** 水印类型 */
  type: 'text' | 'image'
  /** 水印图片地址（type为image时使用） */
  imageUrl?: string
}

/**
 * 有效期配置
 */
export interface ValidityPeriodConfig {
  /** 是否启用有效期 */
  enabled: boolean
  /** 开始时间 */
  startTime?: string
  /** 结束时间 */
  endTime?: string
  /** 有效期提示 */
  message?: string
}

/**
 * 提交次数限制配置
 */
export interface SubmissionLimitConfig {
  /** 是否启用提交限制 */
  enabled: boolean
  /** 每人最多提交次数 */
  maxPerUser: number
  /** 总提交次数限制 */
  maxTotal: number
  /** 超出限制提示 */
  message?: string
}

/**
 * 数据存储配置
 */
export interface DataStorageConfig {
  /** 存储类型 */
  type: 'database' | 'api' | 'both'
  /** 数据库表名 */
  tableName?: string
  /** API地址 */
  apiUrl?: string
  /** API请求方法 */
  apiMethod?: 'POST' | 'PUT' | 'PATCH'
  /** API请求头 */
  apiHeaders?: Record<string, string>
  /** 是否异步保存 */
  asyncSave: boolean
  /** 保存前钩子 */
  beforeSaveHook?: string
  /** 保存后钩子 */
  afterSaveHook?: string
}

/**
 * 表单回调配置
 */
export interface FormCallbackConfig {
  /** 提交成功回调 */
  onSuccess?: CallbackConfig
  /** 提交失败回调 */
  onError?: CallbackConfig
  /** 表单加载完成回调 */
  onLoad?: CallbackConfig
  /** 字段变化回调 */
  onFieldChange?: CallbackConfig
  /** 表单验证失败回调 */
  onValidationError?: CallbackConfig
}

/**
 * 回调配置
 */
export interface CallbackConfig {
  /** 回调类型 */
  type: 'script' | 'api' | 'redirect' | 'message'
  /** 回调脚本（type为script时使用） */
  script?: string
  /** 回调API地址（type为api时使用） */
  apiUrl?: string
  /** 回调API方法（type为api时使用） */
  apiMethod?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  /** 重定向地址（type为redirect时使用） */
  redirectUrl?: string
  /** 提示消息（type为message时使用） */
  message?: string
  /** 消息类型（type为message时使用） */
  messageType?: 'success' | 'warning' | 'info' | 'error'
}

/**
 * 表单 Schema 接口
 */
export interface FormSchema {
  /** Schema 唯一标识 */
  id: string
  /** 表单ID */
  formId: string
  /** Schema 版本 */
  schemaVersion: string
  /** 创建时间 */
  createdAt: string
  /** 更新时间 */
  updatedAt: string
  /** 创建人 */
  createdBy?: string
  /** 更新人 */
  updatedBy?: string
  /** 表单设置 */
  settings: FormSettings
  /** 组件列表 */
  components: ComponentSchema[]
  /** 逻辑规则列表 */
  logicRules: LogicRule[]
  /** 页面配置（多页表单使用） */
  pages?: FormPageConfig[]
  /** 数据源配置 */
  dataSources?: DataSourceConfig[]
  /** 事件配置 */
  events?: EventConfig[]
}

/**
 * 表单页面配置（多页表单）
 */
export interface FormPageConfig {
  /** 页面唯一标识 */
  id: string
  /** 页面名称 */
  name: string
  /** 页面标题 */
  title: string
  /** 页面描述 */
  description?: string
  /** 页面图标 */
  icon?: string
  /** 页面排序 */
  sort: number
  /** 是否启用 */
  enabled: boolean
  /** 显示条件 */
  displayCondition?: LogicCondition[]
  /** 条件连接符 */
  conditionConnector?: LogicConnector
  /** 页面组件列表 */
  components: ComponentSchema[]
}

/**
 * 数据源配置
 */
export interface DataSourceConfig {
  /** 数据源唯一标识 */
  id: string
  /** 数据源名称 */
  name: string
  /** 数据源类型 */
  type: 'static' | 'api' | 'database' | 'form'
  /** 数据源描述 */
  description?: string
  /** 数据源配置 */
  config: {
    /** 静态数据（type为static时使用） */
    data?: unknown[]
    /** API地址（type为api时使用） */
    apiUrl?: string
    /** API请求方法（type为api时使用） */
    apiMethod?: 'GET' | 'POST'
    /** API请求头（type为api时使用） */
    apiHeaders?: Record<string, string>
    /** API请求参数（type为api时使用） */
    apiParams?: Record<string, unknown>
    /** 数据库SQL（type为database时使用） */
    sql?: string
    /** 数据库连接配置（type为database时使用） */
    connection?: string
    /** 源表单ID（type为form时使用） */
    sourceFormId?: string
    /** 源表单字段映射（type为form时使用） */
    fieldMapping?: Record<string, string>
    /** 过滤条件（type为form时使用） */
    filterCondition?: LogicCondition[]
  }
  /** 刷新时机 */
  refreshTrigger: 'load' | 'manual' | 'fieldChange'
  /** 触发刷新的字段 */
  triggerFields?: string[]
  /** 是否缓存 */
  cacheEnabled: boolean
  /** 缓存过期时间（秒） */
  cacheExpireTime: number
  /** 数据处理脚本 */
  dataProcessor?: string
}

/**
 * 事件配置
 */
export interface EventConfig {
  /** 事件唯一标识 */
  id: string
  /** 事件名称 */
  name: string
  /** 事件类型 */
  type:
    | 'formLoad'
    | 'formSubmit'
    | 'formReset'
    | 'fieldChange'
    | 'fieldBlur'
    | 'fieldFocus'
    | 'buttonClick'
    | 'custom'
  /** 事件触发字段（针对字段事件） */
  field?: string
  /** 事件触发按钮ID（针对按钮事件） */
  buttonId?: string
  /** 事件处理脚本 */
  handler: string
  /** 是否启用 */
  enabled: boolean
  /** 事件描述 */
  description?: string
}

/**
 * 表单数据接口
 */
export interface FormData {
  /** 数据ID */
  id: string
  /** 表单ID */
  formId: string
  /** Schema ID */
  schemaId: string
  /** 表单数据 */
  data: Record<string, unknown>
  /** 创建时间 */
  createdAt: string
  /** 更新时间 */
  updatedAt: string
  /** 创建人 */
  createdBy?: string
  /** 更新人 */
  updatedBy?: string
  /** 数据状态 */
  status: 'draft' | 'submitted' | 'approved' | 'rejected' | 'archived'
  /** 工作流实例ID */
  workflowInstanceId?: string
  /** 当前审批节点 */
  currentNodeId?: string
  /** 审批记录 */
  approvalRecords?: ApprovalRecord[]
  /** 扩展信息 */
  extensions?: Record<string, unknown>
}

/**
 * 审批记录
 */
export interface ApprovalRecord {
  /** 记录ID */
  id: string
  /** 节点ID */
  nodeId: string
  /** 节点名称 */
  nodeName: string
  /** 审批人 */
  approver: string
  /** 审批人姓名 */
  approverName: string
  /** 审批动作 */
  action: 'approve' | 'reject' | 'transfer' | 'addSign' | 'recall'
  /** 审批意见 */
  opinion?: string
  /** 审批时间 */
  approvedAt: string
  /** 附件列表 */
  attachments?: Attachment[]
  /** 抄送人员 */
  ccUsers?: string[]
}

/**
 * 附件
 */
export interface Attachment {
  /** 附件ID */
  id: string
  /** 附件名称 */
  name: string
  /** 附件地址 */
  url: string
  /** 附件类型 */
  type: string
  /** 附件大小（字节） */
  size: number
  /** 上传时间 */
  uploadedAt: string
  /** 上传人 */
  uploadedBy: string
}
