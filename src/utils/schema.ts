/**
 * Schema 工具函数
 * 包含创建组件 Schema、验证 Schema、获取字段列表等
 */

import { ComponentType, getComponentInfo, isInputComponent, isContainerComponent } from '../enums/component'
import type {
  ComponentSchema,
  ComponentBaseProps,
  InputComponentProps,
  FormSchema,
  FormSettings,
  FormLayoutConfig,
  FormButtonConfig,
  FormStyleConfig,
  FormDataLinkConfig,
  FormValidationConfig,
  FormWorkflowConfig,
  FormPermissionConfig,
  FormPageConfig,
  LogicRule,
  LogicCondition,
  LogicAction,
  LogicOperator,
  LogicConnector,
  LogicActionType,
  ValidationRule,
  ComponentOption,
} from '../types/schema'
import { FormStatus, VersionStatus, PublishEnvironment } from '../enums/form'
import { generateId, generatePrefixedId, deepClone, isEmpty, isArray, isString, isObject } from './common'

// ========================================
// 组件 Schema 创建
// ========================================

/**
 * 创建组件基础属性
 * @param type 组件类型
 * @param label 组件标签
 * @param field 字段名
 * @returns 组件基础属性
 */
export function createComponentBaseProps(
  type: ComponentType,
  label: string,
  field?: string
): ComponentBaseProps {
  const componentInfo = getComponentInfo(type)
  return {
    id: generateId(),
    type,
    field: field || generatePrefixedId(componentInfo.fieldPrefix || type),
    label,
    hidden: false,
    disabled: false,
    readonly: false,
    clearable: true,
    rules: [],
    config: {},
  }
}

/**
 * 创建输入框组件 Schema
 * @param label 标签
 * @param field 字段名
 * @param props 额外属性
 * @returns 输入框组件 Schema
 */
export function createInputSchema(
  label: string,
  field?: string,
  props?: Partial<InputComponentProps>
): InputComponentProps {
  const baseProps = createComponentBaseProps(ComponentType.INPUT, label, field)
  return {
    ...baseProps,
    inputType: 'text',
    placeholder: `请输入${label}`,
    clearable: true,
    ...props,
  }
}

/**
 * 创建数字输入框组件 Schema
 * @param label 标签
 * @param field 字段名
 * @param props 额外属性
 * @returns 数字输入框组件 Schema
 */
export function createInputNumberSchema(
  label: string,
  field?: string,
  props?: Partial<InputComponentProps>
): InputComponentProps {
  const baseProps = createComponentBaseProps(ComponentType.INPUT_NUMBER, label, field)
  return {
    ...baseProps,
    placeholder: `请输入${label}`,
    min: 0,
    step: 1,
    controls: true,
    ...props,
  }
}

/**
 * 创建下拉选择组件 Schema
 * @param label 标签
 * @param options 选项列表
 * @param field 字段名
 * @param props 额外属性
 * @returns 下拉选择组件 Schema
 */
export function createSelectSchema(
  label: string,
  options: ComponentOption[],
  field?: string,
  props?: Partial<InputComponentProps>
): InputComponentProps {
  const baseProps = createComponentBaseProps(ComponentType.SELECT, label, field)
  return {
    ...baseProps,
    placeholder: `请选择${label}`,
    options,
    clearable: true,
    ...props,
  }
}

/**
 * 创建单选框组件 Schema
 */
export function createRadioSchema(
  label: string,
  options: ComponentOption[],
  field?: string,
  props?: Partial<InputComponentProps>
): InputComponentProps {
  const baseProps = createComponentBaseProps(ComponentType.RADIO, label, field)
  return {
    ...baseProps,
    options,
    direction: 'horizontal',
    ...props,
  }
}

/**
 * 创建复选框组件 Schema
 */
export function createCheckboxSchema(
  label: string,
  options: ComponentOption[],
  field?: string,
  props?: Partial<InputComponentProps>
): InputComponentProps {
  const baseProps = createComponentBaseProps(ComponentType.CHECKBOX, label, field)
  return {
    ...baseProps,
    options,
    direction: 'horizontal',
    ...props,
  }
}

/**
 * 创建开关组件 Schema
 */
export function createSwitchSchema(
  label: string,
  field?: string,
  props?: Partial<InputComponentProps>
): InputComponentProps {
  const baseProps = createComponentBaseProps(ComponentType.SWITCH, label, field)
  return {
    ...baseProps,
    activeValue: true,
    inactiveValue: false,
    ...props,
  }
}

/**
 * 创建日期选择器组件 Schema
 */
export function createDatePickerSchema(
  label: string,
  field?: string,
  props?: Partial<InputComponentProps>
): InputComponentProps {
  const baseProps = createComponentBaseProps(ComponentType.DATE_PICKER, label, field)
  return {
    ...baseProps,
    placeholder: `请选择${label}`,
    dateType: 'date',
    format: 'YYYY-MM-DD',
    valueFormat: 'YYYY-MM-DD',
    ...props,
  }
}

/**
 * 创建时间选择器组件 Schema
 */
export function createTimePickerSchema(
  label: string,
  field?: string,
  props?: Partial<InputComponentProps>
): InputComponentProps {
  const baseProps = createComponentBaseProps(ComponentType.TIME_PICKER, label, field)
  return {
    ...baseProps,
    placeholder: `请选择${label}`,
    format: 'HH:mm:ss',
    valueFormat: 'HH:mm:ss',
    ...props,
  }
}

/**
 * 根据组件类型创建默认 Schema
 * @param type 组件类型
 * @param label 组件标签
 * @param field 字段名
 * @param extraProps 额外属性
 * @returns 组件 Schema
 */
export function createComponentSchema(
  type: ComponentType,
  label: string,
  field?: string,
  extraProps?: Record<string, unknown>
): ComponentSchema {
  const baseProps = createComponentBaseProps(type, label, field)

  const componentInfo = getComponentInfo(type)

  let componentSchema: ComponentSchema = { ...baseProps }

  if (componentInfo.needOptions) {
    ;(componentSchema as unknown as { options: ComponentOption[] }).options = []
  }

  if (componentInfo.isContainer) {
    ;(componentSchema as unknown as { children: ComponentSchema[] }).children = []
  }

  if (type === ComponentType.TABLE) {
    ;(componentSchema as unknown as { columns: unknown[] }).columns = []
  }

  if (type === ComponentType.TABS) {
    ;(componentSchema as unknown as { tabs: unknown[] }).tabs = []
  }

  if (type === ComponentType.GRID) {
    ;(componentSchema as unknown as { columns: number; gutter: number }).columns = 2
    ;(componentSchema as unknown as { gutter: number }).gutter = 16
    ;(componentSchema as unknown as { children: ComponentSchema[][] }).children = []
  }

  if (type === ComponentType.UPLOAD || type === ComponentType.IMAGE_UPLOAD) {
    ;(componentSchema as unknown as { listType: string }).listType = 'text'
    ;(componentSchema as unknown as { multiple: boolean }).multiple = true
  }

  if (type === ComponentType.EDITOR) {
    ;(componentSchema as unknown as { height: string }).height = '300px'
    ;(componentSchema as unknown as { mode: string }).mode = 'default'
  }

  if (type === ComponentType.TITLE) {
    ;(componentSchema as unknown as { content: string }).content = label
    ;(componentSchema as unknown as { level: number }).level = 3
  }

  if (type === ComponentType.TEXT) {
    ;(componentSchema as unknown as { content: string }).content = label
  }

  if (type === ComponentType.ALERT) {
    ;(componentSchema as unknown as { alertType: string }).alertType = 'info'
    ;(componentSchema as unknown as { title: string }).title = label
  }

  if (type === ComponentType.DIVIDER) {
    ;(componentSchema as unknown as { direction: string }).direction = 'horizontal'
  }

  if (type === ComponentType.SIGNATURE) {
    ;(componentSchema as unknown as { width: number }).width = 400
    ;(componentSchema as unknown as { height: number }).height = 200
  }

  if (extraProps) {
    componentSchema = {
      ...componentSchema,
      ...extraProps,
    } as ComponentSchema
  }

  return componentSchema
}

// ========================================
// 表单设置创建
// ========================================

/**
 * 创建默认表单布局配置
 * @returns 表单布局配置
 */
export function createDefaultLayoutConfig(): FormLayoutConfig {
  return {
    layout: 'horizontal',
    labelWidth: '100px',
    labelPosition: 'right',
    columns: 1,
    gutter: 16,
    showRequiredAsterisk: true,
    showLabelColon: true,
    showErrorMessage: true,
    size: 'default',
    disabled: false,
    clearable: true,
  }
}

/**
 * 创建默认表单按钮配置
 * @returns 表单按钮配置
 */
export function createDefaultButtonConfig(): FormButtonConfig {
  return {
    submitText: '提交',
    resetText: '重置',
    saveDraftText: '保存草稿',
    printText: '打印',
    showSubmit: true,
    showReset: true,
    showSaveDraft: false,
    showPrint: false,
    submitSuccessMessage: '提交成功',
    customButtons: [],
  }
}

/**
 * 创建默认表单样式配置
 * @returns 表单样式配置
 */
export function createDefaultStyleConfig(): FormStyleConfig {
  return {
    themeColor: '#409eff',
    backgroundColor: '#f5f7fa',
    cardBackgroundColor: '#ffffff',
    formWidth: '100%',
    formMaxWidth: '800px',
    formMargin: '0 auto',
    formPadding: '24px',
    itemSpacing: '16px',
    titleStyle: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#303133',
      textAlign: 'center',
      margin: '0 0 24px 0',
    },
    labelStyle: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#606266',
    },
    borderRadius: '6px',
    boxShadow: '0 1px 4px rgba(0, 21, 41, 0.08)',
  }
}

/**
 * 创建默认数据联动配置
 * @returns 数据联动配置
 */
export function createDefaultDataLinkConfig(): FormDataLinkConfig {
  return {
    enabled: true,
    rules: [],
    cascadeDepth: 3,
    debounce: true,
    debounceDelay: 300,
  }
}

/**
 * 创建默认验证配置
 * @returns 验证配置
 */
export function createDefaultValidationConfig(): FormValidationConfig {
  return {
    validateTrigger: 'blur',
    realTimeValidation: false,
    validateBeforeSubmit: true,
    scrollToFirstError: true,
    customValidators: [],
  }
}

/**
 * 创建默认工作流配置
 * @returns 工作流配置
 */
export function createDefaultWorkflowConfig(): FormWorkflowConfig {
  return {
    enabled: false,
    nodes: [],
    edges: [],
  }
}

/**
 * 创建默认权限配置
 * @returns 权限配置
 */
export function createDefaultPermissionConfig(): FormPermissionConfig {
  return {
    createPermissions: {
      type: 'all',
    },
    viewPermissions: {
      type: 'all',
    },
    editPermissions: {
      type: 'all',
    },
    deletePermissions: {
      type: 'all',
    },
    exportPermissions: {
      type: 'all',
    },
    fieldPermissions: [],
  }
}

/**
 * 创建默认表单设置
 * @param formName 表单名称
 * @returns 表单设置
 */
export function createDefaultFormSettings(formName: string): FormSettings {
  return {
    formName,
    formDescription: '',
    formIcon: '',
    formCategory: '',
    formTags: [],
    layoutConfig: createDefaultLayoutConfig(),
    buttonConfig: createDefaultButtonConfig(),
    styleConfig: createDefaultStyleConfig(),
    dataLinkConfig: createDefaultDataLinkConfig(),
    validationConfig: createDefaultValidationConfig(),
    workflowConfig: createDefaultWorkflowConfig(),
    permissionConfig: createDefaultPermissionConfig(),
    version: '1.0.0',
    status: FormStatus.DRAFT,
    versionStatus: VersionStatus.DRAFT,
    publishEnvironment: PublishEnvironment.DEVELOPMENT,
    versionControlEnabled: true,
    draftEnabled: true,
    printEnabled: true,
    exportEnabled: true,
  }
}

/**
 * 创建默认表单 Schema
 * @param formId 表单ID
 * @param formName 表单名称
 * @returns 表单 Schema
 */
export function createDefaultFormSchema(formId: string, formName: string): FormSchema {
  return {
    id: generateId(),
    formId,
    schemaVersion: '1.0.0',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    settings: createDefaultFormSettings(formName),
    components: [],
    logicRules: [],
    pages: [],
    dataSources: [],
    events: [],
  }
}

// ========================================
// 逻辑规则创建
// ========================================

/**
 * 创建逻辑条件
 * @param field 字段名
 * @param operator 操作符
 * @param value 比较值
 * @param connector 连接符
 * @returns 逻辑条件
 */
export function createLogicCondition(
  field: string,
  operator: LogicOperator,
  value: unknown,
  connector?: LogicConnector
): LogicCondition {
  return {
    id: generateId(),
    field,
    operator,
    value,
    connector,
  }
}

/**
 * 创建逻辑动作
 * @param type 动作类型
 * @param targetField 目标字段
 * @param value 动作值
 * @returns 逻辑动作
 */
export function createLogicAction(
  type: LogicActionType,
  targetField?: string,
  value?: unknown
): LogicAction {
  return {
    id: generateId(),
    type,
    targetField,
    value,
  }
}

/**
 * 创建逻辑规则
 * @param name 规则名称
 * @param conditions 条件列表
 * @param actions 动作列表
 * @param trigger 触发时机
 * @returns 逻辑规则
 */
export function createLogicRule(
  name: string,
  conditions: LogicCondition[],
  actions: LogicAction[],
  trigger: LogicRule['trigger'] = 'change'
): LogicRule {
  return {
    id: generateId(),
    name,
    enabled: true,
    trigger,
    conditions,
    conditionConnector: 'AND',
    actions,
    priority: 0,
  }
}

// ========================================
// 验证规则创建
// ========================================

/**
 * 创建必填验证规则
 * @param message 提示信息
 * @param trigger 触发时机
 * @returns 验证规则
 */
export function createRequiredRule(
  message = '此项为必填项',
  trigger: ValidationRule['trigger'] = 'blur'
): ValidationRule {
  return {
    required: true,
    message,
    trigger,
  }
}

/**
 * 创建邮箱验证规则
 */
export function createEmailRule(
  message = '请输入正确的邮箱地址',
  trigger: ValidationRule['trigger'] = 'blur'
): ValidationRule {
  return {
    type: 'email',
    message,
    trigger,
  }
}

/**
 * 创建手机号验证规则
 */
export function createPhoneRule(
  message = '请输入正确的手机号',
  trigger: ValidationRule['trigger'] = 'blur'
): ValidationRule {
  return {
    type: 'string',
    pattern: /^1[3-9]\d{9}$/,
    message,
    trigger,
  }
}

/**
 * 创建身份证号验证规则
 */
export function createIdCardRule(
  message = '请输入正确的身份证号',
  trigger: ValidationRule['trigger'] = 'blur'
): ValidationRule {
  return {
    type: 'string',
    pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/,
    message,
    trigger,
  }
}

/**
 * 创建长度验证规则
 */
export function createLengthRule(
  min: number,
  max: number,
  message?: string,
  trigger: ValidationRule['trigger'] = 'blur'
): ValidationRule {
  return {
    min,
    max,
    message: message || `长度必须在 ${min} 到 ${max} 个字符之间`,
    trigger,
  }
}

/**
 * 创建数字范围验证规则
 */
export function createRangeRule(
  min: number,
  max: number,
  message?: string,
  trigger: ValidationRule['trigger'] = 'blur'
): ValidationRule {
  return {
    type: 'number',
    min,
    max,
    message: message || `数值必须在 ${min} 到 ${max} 之间`,
    trigger,
  }
}

/**
 * 创建正则验证规则
 */
export function createPatternRule(
  pattern: string | RegExp,
  message: string,
  trigger: ValidationRule['trigger'] = 'blur'
): ValidationRule {
  return {
    pattern,
    message,
    trigger,
  }
}

/**
 * 创建自定义验证规则
 */
export function createCustomRule(
  validator: string,
  message: string,
  trigger: ValidationRule['trigger'] = 'blur'
): ValidationRule {
  return {
    validator,
    message,
    trigger,
  }
}

// ========================================
// Schema 验证
// ========================================

/**
 * 验证组件 Schema 是否有效
 * @param schema 组件 Schema
 * @returns 验证结果
 */
export function validateComponentSchema(schema: ComponentSchema): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!schema.id) {
    errors.push('组件缺少唯一标识 id')
  }

  if (!schema.type) {
    errors.push('组件缺少类型 type')
  }

  if (!schema.field) {
    errors.push('组件缺少字段名 field')
  }

  if (!schema.label) {
    errors.push('组件缺少标签 label')
  }

  const componentInfo = getComponentInfo(schema.type)

  if (componentInfo.needOptions) {
    const options = (schema as unknown as { options?: ComponentOption[] }).options
    if (!options || options.length === 0) {
      errors.push(`组件 ${schema.label} 缺少选项配置`)
    }
  }

  if (schema.type === ComponentType.TABLE) {
    const columns = (schema as unknown as { columns?: unknown[] }).columns
    if (!columns || columns.length === 0) {
      errors.push(`动态表格 ${schema.label} 缺少列配置`)
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

/**
 * 验证表单 Schema 是否有效
 * @param schema 表单 Schema
 * @returns 验证结果
 */
export function validateFormSchema(schema: FormSchema): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!schema.id) {
    errors.push('表单 Schema 缺少唯一标识 id')
  }

  if (!schema.formId) {
    errors.push('表单 Schema 缺少表单ID formId')
  }

  if (!schema.settings?.formName) {
    errors.push('表单缺少名称 formName')
  }

  const allComponents = getAllComponents(schema)

  const fieldMap = new Map<string, ComponentSchema>()
  for (const comp of allComponents) {
    if (fieldMap.has(comp.field)) {
      errors.push(`字段名 ${comp.field} 重复`)
    } else {
      fieldMap.set(comp.field, comp)
    }

    const compResult = validateComponentSchema(comp)
    if (!compResult.valid) {
      errors.push(...compResult.errors)
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

// ========================================
// Schema 查询与操作
// ========================================

/**
 * 获取所有组件（递归获取容器内的组件）
 * @param schema 表单 Schema 或组件数组
 * @returns 所有组件列表
 */
export function getAllComponents(schema: FormSchema | ComponentSchema[]): ComponentSchema[] {
  const components: ComponentSchema[] = []

  const componentList = isArray(schema) ? schema : schema.components

  function traverse(compList: ComponentSchema[]) {
    for (const comp of compList) {
      components.push(comp)

      if (isContainerComponent(comp.type)) {
        const compWithChildren = comp as unknown as { children?: ComponentSchema[] | ComponentSchema[][] }
        if (compWithChildren.children) {
          if (comp.type === ComponentType.GRID) {
            // 栅格布局的 children 是二维数组
            for (const row of compWithChildren.children as ComponentSchema[][]) {
              traverse(row)
            }
          } else if (comp.type === ComponentType.TABS) {
            // 标签页的 children 在 tabs 中
            const tabsComp = comp as unknown as { tabs?: Array<{ children?: ComponentSchema[] }> }
            if (tabsComp.tabs) {
              for (const tab of tabsComp.tabs) {
                if (tab.children) {
                  traverse(tab.children)
                }
              }
            }
          } else {
            // 普通容器的 children 是一维数组
            traverse(compWithChildren.children as ComponentSchema[])
          }
        }
      }
    }
  }

  traverse(componentList)

  return components
}

/**
 * 获取所有输入型组件
 * @param schema 表单 Schema
 * @returns 输入型组件列表
 */
export function getInputComponents(schema: FormSchema): ComponentSchema[] {
  return getAllComponents(schema).filter((comp) => isInputComponent(comp.type))
}

/**
 * 获取字段列表
 * @param schema 表单 Schema
 * @returns 字段列表（字段名数组
 */
export function getFieldList(schema: FormSchema): string[] {
  return getInputComponents(schema).map((comp) => comp.field)
}

/**
 * 根据字段名查找组件
 * @param schema 表单 Schema
 * @param field 字段名
 * @returns 组件 Schema 或 undefined
 */
export function findComponentByField(
  schema: FormSchema,
  field: string
): ComponentSchema | undefined {
  return getAllComponents(schema).find((comp) => comp.field === field)
}

/**
 * 根据组件ID查找组件
 * @param schema 表单 Schema
 * @param id 组件ID
 * @returns 组件 Schema 或 undefined
 */
export function findComponentById(
  schema: FormSchema,
  id: string
): ComponentSchema | undefined {
  return getAllComponents(schema).find((comp) => comp.id === id)
}

/**
 * 根据组件类型查找组件列表
 * @param schema 表单 Schema
 * @param type 组件类型
 * @returns 组件列表
 */
export function findComponentsByType(
  schema: FormSchema,
  type: ComponentType
): ComponentSchema[] {
  return getAllComponents(schema).filter((comp) => comp.type === type)
}

/**
 * 更新组件属性
 * @param schema 表单 Schema
 * @param componentId 组件ID
 * @param updates 更新的属性
 * @returns 更新后的表单 Schema
 */
export function updateComponent(
  schema: FormSchema,
  componentId: string,
  updates: Partial<ComponentSchema>
): FormSchema {
  const newSchema = deepClone(schema)

  function update(compList: ComponentSchema[]): boolean {
    for (let i = 0; i < compList.length; i++) {
      const comp = compList[i]
      if (comp.id === componentId) {
        compList[i] = { ...comp, ...updates } as ComponentSchema
        return true
      }

      if (isContainerComponent(comp.type)) {
        const compWithChildren = comp as unknown as { children?: ComponentSchema[] | ComponentSchema[][] }
        if (compWithChildren.children) {
          if (comp.type === ComponentType.GRID) {
            for (const row of compWithChildren.children as ComponentSchema[][]) {
              if (update(row)) return true
            }
          } else if (comp.type === ComponentType.TABS) {
            const tabsComp = comp as unknown as { tabs?: Array<{ children?: ComponentSchema[] }> }
            if (tabsComp.tabs) {
              for (const tab of tabsComp.tabs) {
                if (tab.children && update(tab.children)) return true
              }
            }
          } else {
              if (update(compWithChildren.children as ComponentSchema[])) return true
            }
        }
      }
    }
    return false
  }

  update(newSchema.components)
  newSchema.updatedAt = new Date().toISOString()

  return newSchema
}

/**
 * 删除组件
 * @param schema 表单 Schema
 * @param componentId 组件ID
 * @returns 更新后的表单 Schema
 */
export function removeComponent(schema: FormSchema, componentId: string): FormSchema {
  const newSchema = deepClone(schema)

  function remove(compList: ComponentSchema[]): boolean {
    for (let i = 0; i < compList.length; i++) {
      const comp = compList[i]
      if (comp.id === componentId) {
        compList.splice(i, 1)
        return true
      }

      if (isContainerComponent(comp.type)) {
        const compWithChildren = comp as unknown as { children?: ComponentSchema[] | ComponentSchema[][] }
        if (compWithChildren.children) {
          if (comp.type === ComponentType.GRID) {
            for (const row of compWithChildren.children as ComponentSchema[][]) {
              if (remove(row)) return true
            }
          } else if (comp.type === ComponentType.TABS) {
            const tabsComp = comp as unknown as { tabs?: Array<{ children?: ComponentSchema[] }> }
            if (tabsComp.tabs) {
              for (const tab of tabsComp.tabs) {
                if (tab.children && remove(tab.children)) return true
              }
            }
          } else {
            if (remove(compWithChildren.children as ComponentSchema[])) return true
          }
        }
      }
    }
    return false
  }

  remove(newSchema.components)
  newSchema.updatedAt = new Date().toISOString()

  return newSchema
}

/**
 * 移动组件位置
 * @param schema 表单 Schema
 * @param componentId 组件ID
 * @param newIndex 新位置索引
 * @param targetParentId 目标父组件ID（可选）
 * @returns 更新后的表单 Schema
 */
export function moveComponent(
  schema: FormSchema,
  componentId: string,
  newIndex: number,
  targetParentId?: string
): FormSchema {
  const newSchema = deepClone(schema)
  let movedComponent: ComponentSchema | null = null

  function findAndRemove(
    compList: ComponentSchema[]
  ): { found: boolean; list: ComponentSchema[] } {
    for (let i = 0; i < compList.length; i++) {
      const comp = compList[i]
      if (comp.id === componentId) {
        movedComponent = comp
        compList.splice(i, 1)
        return { found: true, list: compList }
      }

      if (isContainerComponent(comp.type)) {
        const compWithChildren = comp as unknown as {
          children?: ComponentSchema[] | ComponentSchema[][]
        }
        if (compWithChildren.children) {
          if (comp.type === ComponentType.GRID) {
            for (const row of compWithChildren.children as ComponentSchema[][]) {
              const result = findAndRemove(row)
              if (result.found) return { found: true, list: row }
            }
          } else if (comp.type === ComponentType.TABS) {
            const tabsComp = comp as unknown as {
              tabs?: Array<{ children?: ComponentSchema[] }>
            }
            if (tabsComp.tabs) {
              for (const tab of tabsComp.tabs) {
                if (tab.children) {
                  const result = findAndRemove(tab.children)
                  if (result.found) return { found: true, list: tab.children }
                }
              }
            }
          } else {
            const result = findAndRemove(compWithChildren.children as ComponentSchema[])
            if (result.found) return { found: true, list: compWithChildren.children as ComponentSchema[] }
          }
        }
      }
    }
    return { found: false, list: compList }
  }

  function insertInto(
    compList: ComponentSchema[],
    targetId?: string
  ): boolean {
    if (!targetId) {
      compList.splice(newIndex, 0, movedComponent!)
      return true
    }

    for (const comp of compList) {
      if (comp.id === targetId && isContainerComponent(comp.type)) {
        const compWithChildren = comp as unknown as { children?: ComponentSchema[] | ComponentSchema[][] }
        if (compWithChildren.children) {
          if (comp.type === ComponentType.GRID) {
            const gridChildren = compWithChildren.children as ComponentSchema[][]
            if (gridChildren.length > 0 && newIndex >= 0) {
              const rowIndex = Math.floor(newIndex / (comp as unknown as { columns?: number }).columns || 2)
              const colIndex = newIndex % (comp as unknown as { columns?: number }).columns || 2
              if (!gridChildren[rowIndex]) {
                gridChildren[rowIndex] = []
              }
              gridChildren[rowIndex].splice(colIndex, 0, movedComponent!)
              return true
            }
          } else if (comp.type === ComponentType.TABS) {
            const tabsComp = comp as unknown as {
              tabs?: Array<{ children?: ComponentSchema[] }>
            }
            if (tabsComp.tabs && tabsComp.tabs.length > 0) {
              const activeTabIndex = 0
              if (!tabsComp.tabs[activeTabIndex].children) {
                tabsComp.tabs[activeTabIndex].children = []
              }
              tabsComp.tabs[activeTabIndex].children.splice(newIndex, 0, movedComponent!)
              return true
            }
          } else {
            const containerChildren = compWithChildren.children as ComponentSchema[]
            containerChildren.splice(newIndex, 0, movedComponent!)
            return true
          }
        }
      }

      if (isContainerComponent(comp.type)) {
        const compWithChildren = comp as unknown as {
          children?: ComponentSchema[] | ComponentSchema[][]
        }
        if (compWithChildren.children) {
          if (comp.type === ComponentType.GRID) {
            for (const row of compWithChildren.children as ComponentSchema[][]) {
              if (insertInto(row, targetId)) return true
            }
          } else if (comp.type === ComponentType.TABS) {
            const tabsComp = comp as unknown as {
              tabs?: Array<{ children?: ComponentSchema[] }>
            }
            if (tabsComp.tabs) {
              for (const tab of tabsComp.tabs) {
                if (tab.children && insertInto(tab.children, targetId)) return true
              }
            }
          } else {
              if (insertInto(compWithChildren.children as ComponentSchema[], targetId)) return true
            }
        }
      }
    }
    return false
  }

  findAndRemove(newSchema.components)

  if (movedComponent) {
    insertInto(newSchema.components, targetParentId)
  }

  newSchema.updatedAt = new Date().toISOString()

  return newSchema
}

// ========================================
// 表单数据操作
// ========================================

/**
 * 根据 Schema 获取默认表单数据默认值
 * @param schema 表单 Schema
 * @returns 表单数据默认值对象
 */
export function getDefaultFormData(schema: FormSchema): Record<string, unknown> {
  const formData: Record<string, unknown> = {}

  const inputComponents = getInputComponents(schema)

  for (const comp of inputComponents) {
    if (comp.defaultValue !== undefined) {
      formData[comp.field] = deepClone(comp.defaultValue)
    } else {
      // 根据组件类型设置默认值
      switch (comp.type) {
        case ComponentType.CHECKBOX:
          formData[comp.field] = []
          break
        case ComponentType.SWITCH:
          formData[comp.field] = false
          break
        case ComponentType.INPUT_NUMBER:
          formData[comp.field] = 0
          break
        case ComponentType.TABLE:
          formData[comp.field] = []
          break
        case ComponentType.UPLOAD:
        case ComponentType.IMAGE_UPLOAD:
          formData[comp.field] = []
          break
        default:
          formData[comp.field] = ''
      }
    }
  }

  return formData
}

/**
 * 检查表单数据是否为空
 * @param data 表单数据
 * @returns 是否为空
 */
export function isFormDataEmpty(data: Record<string, unknown>): boolean {
  if (!data || isEmpty(data)) return true
  return Object.values(data).every((value) => {
    if (isString(value)) return value.trim() === ''
    if (isArray(value)) return value.length === 0
    if (isObject(value)) return isEmpty(value)
    return value === null || value === undefined
  })
}

/**
 * 过滤空值（去除空字符串、null、undefined 的属性
 * @param data 表单数据
 * @returns 过滤后的数据
 */
export function filterEmptyValues(data: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(data)) {
    if (value === null || value === undefined || value === '') continue
    if (isArray(value) && value.length === 0) continue
    if (isObject(value) && isEmpty(value)) continue
    result[key] = value
  }
  return result
}

// ========================================
// 多页表单操作
// ========================================

/**
 * 创建表单页面配置
 * @param name 页面名称
 * @param title 页面标题
 * @param components 组件列表
 * @returns 页面配置
 */
export function createFormPage(
  name: string,
  title: string,
  components: ComponentSchema[] = []
): FormPageConfig {
  return {
    id: generateId(),
    name,
    title,
    sort: 0,
    enabled: true,
    components,
  }
}

/**
 * 获取所有页面组件
 * @param schema 表单 Schema
 * @returns 所有组件列表
 */
export function getAllPageComponents(schema: FormSchema): ComponentSchema[] {
  if (!schema.pages || schema.pages.length === 0) {
    return getAllComponents(schema)
  }

  const allComponents: ComponentSchema[] = []
  for (const page of schema.pages) {
    allComponents.push(...getAllComponents(page.components))
  }
  return allComponents
}

/**
 * 获取指定页面的组件
 * @param schema 表单 Schema
 * @param pageId 页面ID
 * @returns 组件列表
 */
export function getPageComponents(
  schema: FormSchema,
  pageId: string
): ComponentSchema[] {
  if (!schema.pages) return []
  const page = schema.pages.find((p) => p.id === pageId)
  return page ? getAllComponents(page.components) : []
}

// ========================================
// Schema 序列化与反序列化
// ========================================

/**
 * 序列化表单 Schema 为 JSON 字符串
 * @param schema 表单 Schema
 * @param pretty 是否格式化
 * @returns JSON 字符串
 */
export function serializeSchema(schema: FormSchema, pretty = false): string {
  return JSON.stringify(schema, null, pretty ? 2 : 0)
}

/**
 * 解析 JSON 字符串为表单 Schema
 * @param json JSON 字符串
 * @returns 表单 Schema 或 null
 */
export function deserializeSchema(json: string): FormSchema | null {
  try {
    return JSON.parse(json) as FormSchema
  } catch {
    return null
  }
}

/**
 * 克隆表单 Schema
 * @param schema 表单 Schema
 * @returns 克隆后的表单 Schema
 */
export function cloneFormSchema(schema: FormSchema): FormSchema {
  return deepClone(schema)
}
