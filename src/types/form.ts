/**
 * 表单相关类型定义
 * 包含表单状态、版本、工作流、权限等类型
 */

import type { FormStatus, VersionStatus, PublishEnvironment } from '../enums/form'
import type { FormSchema } from './schema'

/**
 * 表单基础信息
 */
export interface FormBasicInfo {
  /** 表单ID */
  id: string
  /** 表单名称 */
  name: string
  /** 表单描述 */
  description?: string
  /** 表单图标 */
  icon?: string
  /** 表单分类 */
  category?: string
  /** 表单标签 */
  tags?: string[]
  /** 表单封面图 */
  coverImage?: string
  /** 表单状态 */
  status: FormStatus
  /** 当前版本号 */
  currentVersion: string
  /** 当前版本状态 */
  currentVersionStatus: VersionStatus
  /** 当前发布环境 */
  currentPublishEnvironment: PublishEnvironment
  /** 表单类型 */
  formType: 'normal' | 'workflow' | 'survey' | 'registration' | 'custom'
  /** 表单编码 */
  formCode?: string
  /** 所属应用ID */
  appId?: string
  /** 所属应用名称 */
  appName?: string
}

/**
 * 表单版本信息
 */
export interface FormVersion {
  /** 版本ID */
  id: string
  /** 表单ID */
  formId: string
  /** 版本号 */
  version: string
  /** 版本描述 */
  description?: string
  /** 版本状态 */
  status: VersionStatus
  /** 发布环境 */
  publishEnvironment: PublishEnvironment
  /** 发布时间 */
  publishedAt?: string
  /** 发布人 */
  publishedBy?: string
  /** Schema ID */
  schemaId: string
  /** 是否为当前版本 */
  isCurrent: boolean
  /** 创建时间 */
  createdAt: string
  /** 创建人 */
  createdBy: string
  /** 更新时间 */
  updatedAt: string
  /** 更新人 */
  updatedBy: string
  /** 变更记录 */
  changeLog?: string
  /** 版本数据快照 */
  schemaSnapshot?: FormSchema
}

/**
 * 表单创建参数
 */
export interface FormCreateParams {
  /** 表单名称 */
  name: string
  /** 表单描述 */
  description?: string
  /** 表单图标 */
  icon?: string
  /** 表单分类 */
  category?: string
  /** 表单标签 */
  tags?: string[]
  /** 表单类型 */
  formType?: 'normal' | 'workflow' | 'survey' | 'registration' | 'custom'
  /** 表单编码 */
  formCode?: string
  /** 所属应用ID */
  appId?: string
  /** 从模板创建时的模板ID */
  templateId?: string
  /** 从其他表单复制时的源表单ID */
  copyFromFormId?: string
  /** 复制时是否包含数据 */
  copyWithData?: boolean
}

/**
 * 表单更新参数
 */
export interface FormUpdateParams {
  /** 表单名称 */
  name?: string
  /** 表单描述 */
  description?: string
  /** 表单图标 */
  icon?: string
  /** 表单分类 */
  category?: string
  /** 表单标签 */
  tags?: string[]
  /** 表单封面图 */
  coverImage?: string
  /** 表单状态 */
  status?: FormStatus
  /** 表单类型 */
  formType?: 'normal' | 'workflow' | 'survey' | 'registration' | 'custom'
  /** 所属应用ID */
  appId?: string
}

/**
 * 表单发布参数
 */
export interface FormPublishParams {
  /** 表单ID */
  formId: string
  /** 版本号 */
  version: string
  /** 版本描述 */
  description?: string
  /** 发布环境 */
  environment: PublishEnvironment
  /** 变更记录 */
  changeLog?: string
  /** 是否发布通知 */
  sendNotification?: boolean
  /** 通知范围 */
  notificationScope?: 'all' | 'specific' | 'role' | 'dept'
  /** 通知人员列表 */
  notificationUsers?: string[]
  /** 是否强制更新旧版本 */
  forceUpdate?: boolean
  /** 是否保留历史数据 */
  retainHistoryData?: boolean
}

/**
 * 表单发布结果
 */
export interface FormPublishResult {
  /** 是否成功 */
  success: boolean
  /** 版本ID */
  versionId?: string
  /** 版本号 */
  version?: string
  /** 发布时间 */
  publishedAt?: string
  /** 表单访问链接 */
  formUrl?: string
  /** 表单二维码 */
  formQrCode?: string
  /** 错误信息 */
  errorMessage?: string
}

/**
 * 表单撤销发布参数
 */
export interface FormUnpublishParams {
  /** 表单ID */
  formId: string
  /** 版本ID */
  versionId: string
  /** 撤销原因 */
  reason?: string
  /** 是否通知已填写用户 */
  notifyUsers?: boolean
  /** 通知内容 */
  notificationContent?: string
}

/**
 * 表单复制参数
 */
export interface FormCopyParams {
  /** 源表单ID */
  sourceFormId: string
  /** 新表单名称 */
  newFormName: string
  /** 新表单描述 */
  newFormDescription?: string
  /** 是否复制组件配置 */
  copyComponents: boolean
  /** 是否复制样式配置 */
  copyStyles: boolean
  /** 是否复制逻辑规则 */
  copyLogic: boolean
  /** 是否复制工作流配置 */
  copyWorkflow: boolean
  /** 是否复制权限配置 */
  copyPermissions: boolean
  /** 是否复制已有数据 */
  copyData: boolean
  /** 数据复制数量限制 */
  dataCopyLimit?: number
}

/**
 * 表单导出参数
 */
export interface FormExportParams {
  /** 表单ID */
  formId: string
  /** 版本ID（可选，默认当前版本） */
  versionId?: string
  /** 导出格式 */
  format: 'json' | 'xml' | 'excel' | 'pdf' | 'word'
  /** 是否包含样式 */
  includeStyles?: boolean
  /** 是否包含逻辑 */
  includeLogic?: boolean
  /** 是否包含示例数据 */
  includeSampleData?: boolean
  /** 导出内容范围 */
  contentScope: 'all' | 'schema' | 'data' | 'settings'
  /** 数据过滤条件 */
  dataFilter?: Record<string, unknown>
  /** 数据导出数量限制 */
  dataLimit?: number
}

/**
 * 表单导入参数
 */
export interface FormImportParams {
  /** 导入文件内容 */
  fileContent: string
  /** 文件格式 */
  format: 'json' | 'xml'
  /** 导入模式 */
  importMode: 'create' | 'overwrite' | 'merge'
  /** 目标表单ID（覆盖或合并时需要） */
  targetFormId?: string
  /** 是否覆盖已有组件 */
  overwriteComponents?: boolean
  /** 是否覆盖已有样式 */
  overwriteStyles?: boolean
  /** 是否覆盖已有逻辑 */
  overwriteLogic?: boolean
  /** 是否覆盖已有权限 */
  overwritePermissions?: boolean
}

/**
 * 表单列表查询参数
 */
export interface FormListQueryParams {
  /** 页码 */
  page: number
  /** 每页数量 */
  pageSize: number
  /** 搜索关键词 */
  keyword?: string
  /** 表单状态 */
  status?: FormStatus[]
  /** 表单类型 */
  formType?: string[]
  /** 表单分类 */
  category?: string
  /** 所属应用ID */
  appId?: string
  /** 创建人 */
  createdBy?: string
  /** 创建时间范围开始 */
  createdAtStart?: string
  /** 创建时间范围结束 */
  createdAtEnd?: string
  /** 更新时间范围开始 */
  updatedAtStart?: string
  /** 更新时间范围结束 */
  updatedAtEnd?: string
  /** 排序字段 */
  sortBy?: 'createdAt' | 'updatedAt' | 'name' | 'status'
  /** 排序方向 */
  sortOrder?: 'asc' | 'desc'
  /** 是否包含已删除 */
  includeDeleted?: boolean
  /** 是否只查询我创建的 */
  onlyMyCreated?: boolean
  /** 是否只查询我有权限的 */
  onlyMyPermission?: boolean
}

/**
 * 表单列表项
 */
export interface FormListItem {
  /** 表单ID */
  id: string
  /** 表单名称 */
  name: string
  /** 表单描述 */
  description?: string
  /** 表单图标 */
  icon?: string
  /** 表单分类 */
  category?: string
  /** 表单标签 */
  tags?: string[]
  /** 表单封面图 */
  coverImage?: string
  /** 表单状态 */
  status: FormStatus
  /** 表单状态文字 */
  statusText: string
  /** 表单类型 */
  formType: string
  /** 表单类型文字 */
  formTypeText: string
  /** 当前版本号 */
  currentVersion: string
  /** 当前版本状态 */
  currentVersionStatus: VersionStatus
  /** 发布环境 */
  publishEnvironment: PublishEnvironment
  /** 数据量 */
  dataCount: number
  /** 今日访问量 */
  todayVisitCount: number
  /** 总访问量 */
  totalVisitCount: number
  /** 所属应用ID */
  appId?: string
  /** 所属应用名称 */
  appName?: string
  /** 创建人ID */
  createdBy: string
  /** 创建人姓名 */
  createdByName: string
  /** 创建时间 */
  createdAt: string
  /** 更新人ID */
  updatedBy: string
  /** 更新人姓名 */
  updatedByName: string
  /** 更新时间 */
  updatedAt: string
  /** 发布时间 */
  publishedAt?: string
  /** 发布人姓名 */
  publishedByName?: string
  /** 是否启用工作流 */
  hasWorkflow: boolean
  /** 是否设置了权限 */
  hasPermission: boolean
}

/**
 * 表单列表结果
 */
export interface FormListResult {
  /** 列表数据 */
  list: FormListItem[]
  /** 总数 */
  total: number
  /** 当前页码 */
  page: number
  /** 每页数量 */
  pageSize: number
}

/**
 * 表单详情
 */
export interface FormDetail {
  /** 基础信息 */
  basicInfo: FormBasicInfo
  /** 当前版本Schema */
  currentSchema: FormSchema
  /** 版本列表 */
  versions: FormVersion[]
  /** 统计信息 */
  statistics: FormStatistics
  /** 权限信息 */
  permissions: FormPermissions
}

/**
 * 表单统计信息
 */
export interface FormStatistics {
  /** 总数据量 */
  totalDataCount: number
  /** 今日新增数据量 */
  todayDataCount: number
  /** 本周新增数据量 */
  weekDataCount: number
  /** 本月新增数据量 */
  monthDataCount: number
  /** 总访问量 */
  totalVisitCount: number
  /** 今日访问量 */
  todayVisitCount: number
  /** 本周访问量 */
  weekVisitCount: number
  /** 本月访问量 */
  monthVisitCount: number
  /** 平均填写时长（秒） */
  averageFillTime: number
  /** 放弃率 */
  abandonRate: number
  /** 完成率 */
  completionRate: number
  /** 按日期的数据趋势 */
  dataTrendByDate?: FormDataTrendItem[]
  /** 按字段的填写统计 */
  fieldStatistics?: FormFieldStatistic[]
}

/**
 * 表单数据趋势项
 */
export interface FormDataTrendItem {
  /** 日期 */
  date: string
  /** 新增数据量 */
  newDataCount: number
  /** 访问量 */
  visitCount: number
  /** 完成量 */
  completionCount: number
}

/**
 * 表单字段统计
 */
export interface FormFieldStatistic {
  /** 字段名 */
  field: string
  /** 字段标签 */
  label: string
  /** 字段类型 */
  type: string
  /** 填写次数 */
  fillCount: number
  /** 留空次数 */
  emptyCount: number
  /** 填写率 */
  fillRate: number
  /** 唯一值数量 */
  uniqueValueCount: number
  /** 值分布 */
  valueDistribution?: Array<{ value: unknown; count: number; percentage: number }>
}

/**
 * 表单权限信息
 */
export interface FormPermissions {
  /** 当前用户是否可查看 */
  canView: boolean
  /** 当前用户是否可编辑 */
  canEdit: boolean
  /** 当前用户是否可删除 */
  canDelete: boolean
  /** 当前用户是否可发布 */
  canPublish: boolean
  /** 当前用户是否可导出 */
  canExport: boolean
  /** 当前用户是否可复制 */
  canCopy: boolean
  /** 当前用户是否可查看数据 */
  canViewData: boolean
  /** 当前用户是否可编辑数据 */
  canEditData: boolean
  /** 当前用户是否可删除数据 */
  canDeleteData: boolean
  /** 当前用户是否可导出数据 */
  canExportData: boolean
  /** 当前用户是否可管理权限 */
  canManagePermission: boolean
}

/**
 * 表单回收站项
 */
export interface FormRecycleItem {
  /** 表单ID */
  id: string
  /** 表单名称 */
  name: string
  /** 表单描述 */
  description?: string
  /** 删除时间 */
  deletedAt: string
  /** 删除人 */
  deletedBy: string
  /** 删除人姓名 */
  deletedByName: string
  /** 数据量 */
  dataCount: number
  /** 剩余天数（自动永久删除前） */
  remainingDays: number
}

/**
 * 表单回收站恢复参数
 */
export interface FormRestoreParams {
  /** 表单ID */
  formId: string
  /** 恢复后是否自动发布 */
  autoPublish?: boolean
  /** 发布环境 */
  publishEnvironment?: PublishEnvironment
}

/**
 * 表单模板信息
 */
export interface FormTemplate {
  /** 模板ID */
  id: string
  /** 模板名称 */
  name: string
  /** 模板描述 */
  description?: string
  /** 模板图标 */
  icon?: string
  /** 模板分类 */
  category?: string
  /** 模板标签 */
  tags?: string[]
  /** 模板封面图 */
  coverImage?: string
  /** 预览图 */
  previewImages?: string[]
  /** 模板类型 */
  templateType: 'system' | 'custom' | 'market'
  /** 是否免费 */
  isFree: boolean
  /** 价格 */
  price?: number
  /** 使用次数 */
  useCount: number
  /** 收藏数 */
  favoriteCount: number
  /** 评分 */
  rating: number
  /** 评分人数 */
  ratingCount: number
  /** 作者ID */
  authorId?: string
  /** 作者姓名 */
  authorName?: string
  /** 是否为官方模板 */
  isOfficial: boolean
  /** 是否推荐 */
  isRecommended: boolean
  /** 是否热门 */
  isHot: boolean
  /** 是否最新 */
  isNew: boolean
  /** 创建时间 */
  createdAt: string
  /** 更新时间 */
  updatedAt: string
}

/**
 * 表单预览配置
 */
export interface FormPreviewConfig {
  /** 预览模式 */
  mode: 'pc' | 'mobile' | 'tablet'
  /** 预览环境 */
  environment: 'development' | 'test' | 'production'
  /** 是否显示边框 */
  showBorder: boolean
  /** 是否显示设备外壳 */
  showDeviceFrame: boolean
  /** 预览缩放比例 */
  scale: number
  /** 模拟数据 */
  mockData?: Record<string, unknown>
  /** 是否模拟工作流 */
  mockWorkflow?: boolean
  /** 当前模拟用户 */
  mockUserId?: string
  /** 当前模拟角色 */
  mockRoleIds?: string[]
}

/**
 * 表单数据提交参数
 */
export interface FormDataSubmitParams {
  /** 表单ID */
  formId: string
  /** 版本ID */
  versionId: string
  /** 表单数据 */
  data: Record<string, unknown>
  /** 是否为草稿 */
  isDraft?: boolean
  /** 数据ID（编辑时需要） */
  dataId?: string
  /** 工作流实例ID（流程表单需要） */
  workflowInstanceId?: string
  /** 当前节点ID */
  currentNodeId?: string
  /** 提交备注 */
  remark?: string
  /** 附件列表 */
  attachments?: Array<{ name: string; url: string; type: string }>
}

/**
 * 表单数据提交结果
 */
export interface FormDataSubmitResult {
  /** 是否成功 */
  success: boolean
  /** 数据ID */
  dataId?: string
  /** 工作流实例ID */
  workflowInstanceId?: string
  /** 下一步节点ID */
  nextNodeId?: string
  /** 提示信息 */
  message?: string
  /** 跳转链接 */
  jumpUrl?: string
  /** 错误详情 */
  errors?: Array<{ field: string; message: string }>
}

/**
 * 表单字段映射配置
 */
export interface FormFieldMapping {
  /** 源字段 */
  sourceField: string
  /** 目标字段 */
  targetField: string
  /** 转换规则 */
  transformRule?: 'direct' | 'format' | 'calculate' | 'lookup' | 'custom'
  /** 转换表达式 */
  transformExpression?: string
  /** 默认值 */
  defaultValue?: unknown
  /** 是否必填 */
  required?: boolean
}
