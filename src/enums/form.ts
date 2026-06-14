/**
 * 表单相关枚举
 * 包含表单状态枚举、版本状态枚举、发布环境枚举
 */

/**
 * 表单状态枚举
 */
export enum FormStatus {
  /** 草稿状态 */
  DRAFT = 'draft',
  /** 设计中 */
  DESIGNING = 'designing',
  /** 待审核 */
  PENDING_REVIEW = 'pendingReview',
  /** 审核中 */
  REVIEWING = 'reviewing',
  /** 已发布 */
  PUBLISHED = 'published',
  /** 已下线 */
  OFFLINE = 'offline',
  /** 已停用 */
  DISABLED = 'disabled',
  /** 已归档 */
  ARCHIVED = 'archived',
  /** 已删除（回收站） */
  DELETED = 'deleted',
}

/**
 * 表单状态名称映射
 */
export const FormStatusMap: Record<FormStatus, string> = {
  [FormStatus.DRAFT]: '草稿',
  [FormStatus.DESIGNING]: '设计中',
  [FormStatus.PENDING_REVIEW]: '待审核',
  [FormStatus.REVIEWING]: '审核中',
  [FormStatus.PUBLISHED]: '已发布',
  [FormStatus.OFFLINE]: '已下线',
  [FormStatus.DISABLED]: '已停用',
  [FormStatus.ARCHIVED]: '已归档',
  [FormStatus.DELETED]: '已删除',
}

/**
 * 表单状态颜色映射
 */
export const FormStatusColorMap: Record<FormStatus, string> = {
  [FormStatus.DRAFT]: '#909399',
  [FormStatus.DESIGNING]: '#409eff',
  [FormStatus.PENDING_REVIEW]: '#e6a23c',
  [FormStatus.REVIEWING]: '#e6a23c',
  [FormStatus.PUBLISHED]: '#67c23a',
  [FormStatus.OFFLINE]: '#f56c6c',
  [FormStatus.DISABLED]: '#909399',
  [FormStatus.ARCHIVED]: '#909399',
  [FormStatus.DELETED]: '#f56c6c',
}

/**
 * 表单状态类型映射（用于 Element Plus Tag 组件）
 */
export const FormStatusTypeMap: Record<FormStatus, 'success' | 'warning' | 'info' | 'danger' | 'primary'> = {
  [FormStatus.DRAFT]: 'info',
  [FormStatus.DESIGNING]: 'primary',
  [FormStatus.PENDING_REVIEW]: 'warning',
  [FormStatus.REVIEWING]: 'warning',
  [FormStatus.PUBLISHED]: 'success',
  [FormStatus.OFFLINE]: 'danger',
  [FormStatus.DISABLED]: 'info',
  [FormStatus.ARCHIVED]: 'info',
  [FormStatus.DELETED]: 'danger',
}

/**
 * 版本状态枚举
 */
export enum VersionStatus {
  /** 草稿版本 */
  DRAFT = 'draft',
  /** 待发布 */
  PENDING_PUBLISH = 'pendingPublish',
  /** 已发布 */
  PUBLISHED = 'published',
  /** 已下线 */
  OFFLINE = 'offline',
  /** 历史版本 */
  HISTORY = 'history',
  /** 已废弃 */
  DEPRECATED = 'deprecated',
}

/**
 * 版本状态名称映射
 */
export const VersionStatusMap: Record<VersionStatus, string> = {
  [VersionStatus.DRAFT]: '草稿版本',
  [VersionStatus.PENDING_PUBLISH]: '待发布',
  [VersionStatus.PUBLISHED]: '已发布',
  [VersionStatus.OFFLINE]: '已下线',
  [VersionStatus.HISTORY]: '历史版本',
  [VersionStatus.DEPRECATED]: '已废弃',
}

/**
 * 版本状态颜色映射
 */
export const VersionStatusColorMap: Record<VersionStatus, string> = {
  [VersionStatus.DRAFT]: '#909399',
  [VersionStatus.PENDING_PUBLISH]: '#e6a23c',
  [VersionStatus.PUBLISHED]: '#67c23a',
  [VersionStatus.OFFLINE]: '#f56c6c',
  [VersionStatus.HISTORY]: '#909399',
  [VersionStatus.DEPRECATED]: '#f56c6c',
}

/**
 * 版本状态类型映射
 */
export const VersionStatusTypeMap: Record<VersionStatus, 'success' | 'warning' | 'info' | 'danger' | 'primary'> = {
  [VersionStatus.DRAFT]: 'info',
  [VersionStatus.PENDING_PUBLISH]: 'warning',
  [VersionStatus.PUBLISHED]: 'success',
  [VersionStatus.OFFLINE]: 'danger',
  [VersionStatus.HISTORY]: 'info',
  [VersionStatus.DEPRECATED]: 'danger',
}

/**
 * 发布环境枚举
 */
export enum PublishEnvironment {
  /** 开发环境 */
  DEVELOPMENT = 'development',
  /** 测试环境 */
  TEST = 'test',
  /** 预发布环境 */
  STAGING = 'staging',
  /** 生产环境 */
  PRODUCTION = 'production',
}

/**
 * 发布环境名称映射
 */
export const PublishEnvironmentMap: Record<PublishEnvironment, string> = {
  [PublishEnvironment.DEVELOPMENT]: '开发环境',
  [PublishEnvironment.TEST]: '测试环境',
  [PublishEnvironment.STAGING]: '预发布环境',
  [PublishEnvironment.PRODUCTION]: '生产环境',
}

/**
 * 发布环境颜色映射
 */
export const PublishEnvironmentColorMap: Record<PublishEnvironment, string> = {
  [PublishEnvironment.DEVELOPMENT]: '#909399',
  [PublishEnvironment.TEST]: '#e6a23c',
  [PublishEnvironment.STAGING]: '#409eff',
  [PublishEnvironment.PRODUCTION]: '#67c23a',
}

/**
 * 发布环境类型映射
 */
export const PublishEnvironmentTypeMap: Record<PublishEnvironment, 'success' | 'warning' | 'info' | 'danger' | 'primary'> = {
  [PublishEnvironment.DEVELOPMENT]: 'info',
  [PublishEnvironment.TEST]: 'warning',
  [PublishEnvironment.STAGING]: 'primary',
  [PublishEnvironment.PRODUCTION]: 'success',
}

/**
 * 表单类型枚举
 */
export enum FormType {
  /** 普通表单 */
  NORMAL = 'normal',
  /** 工作流表单 */
  WORKFLOW = 'workflow',
  /** 调查问卷 */
  SURVEY = 'survey',
  /** 注册表单 */
  REGISTRATION = 'registration',
  /** 审批表单 */
  APPROVAL = 'approval',
  /** 自定义表单 */
  CUSTOM = 'custom',
}

/**
 * 表单类型名称映射
 */
export const FormTypeMap: Record<FormType, string> = {
  [FormType.NORMAL]: '普通表单',
  [FormType.WORKFLOW]: '工作流表单',
  [FormType.SURVEY]: '调查问卷',
  [FormType.REGISTRATION]: '注册表单',
  [FormType.APPROVAL]: '审批表单',
  [FormType.CUSTOM]: '自定义表单',
}

/**
 * 表单数据状态枚举
 */
export enum FormDataStatus {
  /** 草稿 */
  DRAFT = 'draft',
  /** 已提交 */
  SUBMITTED = 'submitted',
  /** 审批中 */
  APPROVING = 'approving',
  /** 已通过 */
  APPROVED = 'approved',
  /** 已驳回 */
  REJECTED = 'rejected',
  /** 已撤回 */
  RECALLED = 'recalled',
  /** 已取消 */
  CANCELLED = 'cancelled',
  /** 已归档 */
  ARCHIVED = 'archived',
}

/**
 * 表单数据状态名称映射
 */
export const FormDataStatusMap: Record<FormDataStatus, string> = {
  [FormDataStatus.DRAFT]: '草稿',
  [FormDataStatus.SUBMITTED]: '已提交',
  [FormDataStatus.APPROVING]: '审批中',
  [FormDataStatus.APPROVED]: '已通过',
  [FormDataStatus.REJECTED]: '已驳回',
  [FormDataStatus.RECALLED]: '已撤回',
  [FormDataStatus.CANCELLED]: '已取消',
  [FormDataStatus.ARCHIVED]: '已归档',
}

/**
 * 表单数据状态颜色映射
 */
export const FormDataStatusColorMap: Record<FormDataStatus, string> = {
  [FormDataStatus.DRAFT]: '#909399',
  [FormDataStatus.SUBMITTED]: '#409eff',
  [FormDataStatus.APPROVING]: '#e6a23c',
  [FormDataStatus.APPROVED]: '#67c23a',
  [FormDataStatus.REJECTED]: '#f56c6c',
  [FormDataStatus.RECALLED]: '#909399',
  [FormDataStatus.CANCELLED]: '#f56c6c',
  [FormDataStatus.ARCHIVED]: '#909399',
}

/**
 * 工作流节点类型枚举
 */
export enum WorkflowNodeType {
  /** 开始节点 */
  START = 'start',
  /** 结束节点 */
  END = 'end',
  /** 审批节点 */
  APPROVE = 'approve',
  /** 条件节点 */
  CONDITION = 'condition',
  /** 并行节点 */
  PARALLEL = 'parallel',
  /** 子流程节点 */
  SUBPROCESS = 'subprocess',
  /** 抄送节点 */
  CC = 'cc',
  /** 自动处理节点 */
  AUTOMATIC = 'automatic',
  /** 延迟节点 */
  DELAY = 'delay',
  /** 自定义节点 */
  CUSTOM = 'custom',
}

/**
 * 工作流节点类型名称映射
 */
export const WorkflowNodeTypeMap: Record<WorkflowNodeType, string> = {
  [WorkflowNodeType.START]: '开始',
  [WorkflowNodeType.END]: '结束',
  [WorkflowNodeType.APPROVE]: '审批',
  [WorkflowNodeType.CONDITION]: '条件',
  [WorkflowNodeType.PARALLEL]: '并行',
  [WorkflowNodeType.SUBPROCESS]: '子流程',
  [WorkflowNodeType.CC]: '抄送',
  [WorkflowNodeType.AUTOMATIC]: '自动处理',
  [WorkflowNodeType.DELAY]: '延迟',
  [WorkflowNodeType.CUSTOM]: '自定义',
}

/**
 * 审批类型枚举
 */
export enum ApproveType {
  /** 依次审批（会签） */
  SEQUENTIAL = 'sequential',
  /** 任意一人通过即可（或签） */
  ANY = 'any',
  /** 所有人通过（会签） */
  ALL = 'all',
  /** 按比例通过 */
  PERCENTAGE = 'percentage',
  /** 单人审批 */
  SINGLE = 'single',
}

/**
 * 审批类型名称映射
 */
export const ApproveTypeMap: Record<ApproveType, string> = {
  [ApproveType.SEQUENTIAL]: '依次审批',
  [ApproveType.ANY]: '或签',
  [ApproveType.ALL]: '会签',
  [ApproveType.PERCENTAGE]: '比例通过',
  [ApproveType.SINGLE]: '单人审批',
}

/**
 * 审批动作枚举
 */
export enum ApproveAction {
  /** 通过 */
  APPROVE = 'approve',
  /** 驳回 */
  REJECT = 'reject',
  /** 转交 */
  TRANSFER = 'transfer',
  /** 加签 */
  ADD_SIGN = 'addSign',
  /** 前加签 */
  ADD_SIGN_BEFORE = 'addSignBefore',
  /** 后加签 */
  ADD_SIGN_AFTER = 'addSignAfter',
  /** 撤回 */
  RECALL = 'recall',
  /** 退回 */
  RETURN = 'return',
  /** 取消 */
  CANCEL = 'cancel',
  /** 打印 */
  PRINT = 'print',
}

/**
 * 审批动作名称映射
 */
export const ApproveActionMap: Record<ApproveAction, string> = {
  [ApproveAction.APPROVE]: '通过',
  [ApproveAction.REJECT]: '驳回',
  [ApproveAction.TRANSFER]: '转交',
  [ApproveAction.ADD_SIGN]: '加签',
  [ApproveAction.ADD_SIGN_BEFORE]: '前加签',
  [ApproveAction.ADD_SIGN_AFTER]: '后加签',
  [ApproveAction.RECALL]: '撤回',
  [ApproveAction.RETURN]: '退回',
  [ApproveAction.CANCEL]: '取消',
  [ApproveAction.PRINT]: '打印',
}

/**
 * 权限类型枚举
 */
export enum PermissionType {
  /** 所有人 */
  ALL = 'all',
  /** 指定人员 */
  SPECIFIC = 'specific',
  /** 指定角色 */
  ROLE = 'role',
  /** 指定部门 */
  DEPARTMENT = 'dept',
  /** 指定用户 */
  USER = 'user',
  /** 自定义表达式 */
  CUSTOM = 'custom',
  /** 仅自己 */
  SELF = 'self',
  /** 部门及其下级 */
  DEPARTMENT_AND_SUB = 'deptAndSub',
  /** 表单创建人 */
  CREATOR = 'creator',
  /** 表单管理员 */
  ADMIN = 'admin',
}

/**
 * 权限类型名称映射
 */
export const PermissionTypeMap: Record<PermissionType, string> = {
  [PermissionType.ALL]: '所有人',
  [PermissionType.SPECIFIC]: '指定人员',
  [PermissionType.ROLE]: '指定角色',
  [PermissionType.DEPARTMENT]: '指定部门',
  [PermissionType.USER]: '指定用户',
  [PermissionType.CUSTOM]: '自定义',
  [PermissionType.SELF]: '仅自己',
  [PermissionType.DEPARTMENT_AND_SUB]: '部门及其下级',
  [PermissionType.CREATOR]: '表单创建人',
  [PermissionType.ADMIN]: '表单管理员',
}

/**
 * 字段权限枚举
 */
export enum FieldPermission {
  /** 可编辑 */
  EDITABLE = 'editable',
  /** 只读 */
  READONLY = 'readonly',
  /** 隐藏 */
  HIDDEN = 'hidden',
}

/**
 * 字段权限名称映射
 */
export const FieldPermissionMap: Record<FieldPermission, string> = {
  [FieldPermission.EDITABLE]: '可编辑',
  [FieldPermission.READONLY]: '只读',
  [FieldPermission.HIDDEN]: '隐藏',
}

/**
 * 导出格式枚举
 */
export enum ExportFormat {
  /** JSON */
  JSON = 'json',
  /** XML */
  XML = 'xml',
  /** Excel */
  EXCEL = 'excel',
  /** PDF */
  PDF = 'pdf',
  /** Word */
  WORD = 'word',
  /** CSV */
  CSV = 'csv',
  /** 图片 */
  IMAGE = 'image',
}

/**
 * 导出格式名称映射
 */
export const ExportFormatMap: Record<ExportFormat, string> = {
  [ExportFormat.JSON]: 'JSON',
  [ExportFormat.XML]: 'XML',
  [ExportFormat.EXCEL]: 'Excel',
  [ExportFormat.PDF]: 'PDF',
  [ExportFormat.WORD]: 'Word',
  [ExportFormat.CSV]: 'CSV',
  [ExportFormat.IMAGE]: '图片',
}

/**
 * 导入模式枚举
 */
export enum ImportMode {
  /** 创建新表单 */
  CREATE = 'create',
  /** 覆盖现有表单 */
  OVERWRITE = 'overwrite',
  /** 合并到现有表单 */
  MERGE = 'merge',
}

/**
 * 导入模式名称映射
 */
export const ImportModeMap: Record<ImportMode, string> = {
  [ImportMode.CREATE]: '创建新表单',
  [ImportMode.OVERWRITE]: '覆盖现有',
  [ImportMode.MERGE]: '合并到现有',
}

/**
 * 预览模式枚举
 */
export enum PreviewMode {
  /** PC端 */
  PC = 'pc',
  /** 移动端 */
  MOBILE = 'mobile',
  /** 平板 */
  TABLET = 'tablet',
}

/**
 * 预览模式名称映射
 */
export const PreviewModeMap: Record<PreviewMode, string> = {
  [PreviewMode.PC]: 'PC端',
  [PreviewMode.MOBILE]: '移动端',
  [PreviewMode.TABLET]: '平板',
}

/**
 * 模板类型枚举
 */
export enum TemplateType {
  /** 系统模板 */
  SYSTEM = 'system',
  /** 自定义模板 */
  CUSTOM = 'custom',
  /** 市场模板 */
  MARKET = 'market',
  /** 企业模板 */
  ENTERPRISE = 'enterprise',
}

/**
 * 模板类型名称映射
 */
export const TemplateTypeMap: Record<TemplateType, string> = {
  [TemplateType.SYSTEM]: '系统模板',
  [TemplateType.CUSTOM]: '自定义模板',
  [TemplateType.MARKET]: '市场模板',
  [TemplateType.ENTERPRISE]: '企业模板',
}

/**
 * 表单分类枚举
 */
export enum FormCategory {
  /** 人事行政 */
  HR = 'hr',
  /** 财务报销 */
  FINANCE = 'finance',
  /** 客户管理 */
  CRM = 'crm',
  /** 项目管理 */
  PROJECT = 'project',
  /** 采购库存 */
  PURCHASE = 'purchase',
  /** IT服务 */
  IT = 'it',
  /** 市场运营 */
  MARKETING = 'marketing',
  /** 客服支持 */
  SUPPORT = 'support',
  /** 其他 */
  OTHER = 'other',
}

/**
 * 表单分类名称映射
 */
export const FormCategoryMap: Record<FormCategory, string> = {
  [FormCategory.HR]: '人事行政',
  [FormCategory.FINANCE]: '财务报销',
  [FormCategory.CRM]: '客户管理',
  [FormCategory.PROJECT]: '项目管理',
  [FormCategory.PURCHASE]: '采购库存',
  [FormCategory.IT]: 'IT服务',
  [FormCategory.MARKETING]: '市场运营',
  [FormCategory.SUPPORT]: '客服支持',
  [FormCategory.OTHER]: '其他',
}

/**
 * 获取表单状态信息
 * @param status 表单状态
 * @returns 状态信息对象
 */
export function getFormStatusInfo(status: FormStatus) {
  return {
    status,
    name: FormStatusMap[status] || status,
    color: FormStatusColorMap[status] || '#909399',
    type: FormStatusTypeMap[status] || 'info',
  }
}

/**
 * 获取版本状态信息
 * @param status 版本状态
 * @returns 状态信息对象
 */
export function getVersionStatusInfo(status: VersionStatus) {
  return {
    status,
    name: VersionStatusMap[status] || status,
    color: VersionStatusColorMap[status] || '#909399',
    type: VersionStatusTypeMap[status] || 'info',
  }
}

/**
 * 获取发布环境信息
 * @param environment 发布环境
 * @returns 环境信息对象
 */
export function getPublishEnvironmentInfo(environment: PublishEnvironment) {
  return {
    environment,
    name: PublishEnvironmentMap[environment] || environment,
    color: PublishEnvironmentColorMap[environment] || '#909399',
    type: PublishEnvironmentTypeMap[environment] || 'info',
  }
}

/**
 * 获取表单数据状态信息
 * @param status 数据状态
 * @returns 状态信息对象
 */
export function getFormDataStatusInfo(status: FormDataStatus) {
  return {
    status,
    name: FormDataStatusMap[status] || status,
    color: FormDataStatusColorMap[status] || '#909399',
  }
}
