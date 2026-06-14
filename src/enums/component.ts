/**
 * 组件类型枚举
 * 包含所有 30+ 组件的类型常量和分类
 */

/**
 * 组件类型枚举
 */
export enum ComponentType {
  // ========================================
  // 基础组件 (Basic Components)
  // ========================================

  /** 单行输入框 */
  INPUT = 'input',
  /** 多行文本框 */
  TEXTAREA = 'textarea',
  /** 密码输入框 */
  PASSWORD = 'password',
  /** 数字输入框 */
  INPUT_NUMBER = 'inputNumber',
  /** 下拉选择框 */
  SELECT = 'select',
  /** 单选框组 */
  RADIO = 'radio',
  /** 复选框组 */
  CHECKBOX = 'checkbox',
  /** 开关组件 */
  SWITCH = 'switch',
  /** 日期选择器 */
  DATE_PICKER = 'datePicker',
  /** 时间选择器 */
  TIME_PICKER = 'timePicker',
  /** 日期时间选择器 */
  DATETIME_PICKER = 'datetimePicker',
  /** 日期范围选择器 */
  DATE_RANGE = 'dateRange',
  /** 时间范围选择器 */
  TIME_RANGE = 'timeRange',

  // ========================================
  // 高级组件 (Advanced Components)
  // ========================================

  /** 级联选择器 */
  CASCADER = 'cascader',
  /** 滑块组件 */
  SLIDER = 'slider',
  /** 评分组件 */
  RATE = 'rate',
  /** 颜色选择器 */
  COLOR_PICKER = 'colorPicker',
  /** 文件上传 */
  UPLOAD = 'upload',
  /** 图片上传 */
  IMAGE_UPLOAD = 'imageUpload',
  /** 富文本编辑器 */
  EDITOR = 'editor',
  /** 动态表格 */
  TABLE = 'table',
  /** 数据联动选择 */
  LINKAGE_SELECT = 'linkageSelect',
  /** 地址选择器 */
  ADDRESS = 'address',

  // ========================================
  // 布局组件 (Layout Components)
  // ========================================

  /** 栅格布局 */
  GRID = 'grid',
  /** 卡片容器 */
  CARD = 'card',
  /** 分组容器 */
  GROUP = 'group',
  /** 标签页容器 */
  TABS = 'tabs',
  /** 分割线 */
  DIVIDER = 'divider',
  /** 空白占位 */
  SPACE = 'space',

  // ========================================
  // 展示组件 (Display Components)
  // ========================================

  /** 标题组件 */
  TITLE = 'title',
  /** 文本组件 */
  TEXT = 'text',
  /** 提示组件 */
  ALERT = 'alert',
  /** 图标组件 */
  ICON = 'icon',
  /** 图片展示 */
  IMAGE = 'image',
  /** 链接组件 */
  LINK = 'link',

  // ========================================
  // 业务组件 (Business Components)
  // ========================================

  /** 省市区选择 */
  REGION_SELECT = 'regionSelect',
  /** 员工选择 */
  USER_SELECT = 'userSelect',
  /** 部门选择 */
  DEPARTMENT_SELECT = 'departmentSelect',
  /** 签名组件 */
  SIGNATURE = 'signature',
  /** 位置选择 */
  LOCATION_SELECT = 'locationSelect',
  /** 条形码 */
  BARCODE = 'barcode',
  /** 二维码 */
  QRCODE = 'qrcode',
  /** 身份证号输入 */
  ID_CARD = 'idCard',
  /** 手机号输入 */
  PHONE = 'phone',
  /** 邮箱输入 */
  EMAIL = 'email',
  /** 金额输入 */
  MONEY = 'money',
  /** 百分比输入 */
  PERCENT = 'percent',
  /** 计算公式 */
  FORMULA = 'formula',

  // ========================================
  // 自定义组件 (Custom Components)
  // ========================================

  /** 自定义组件 */
  CUSTOM = 'custom',
  /** 子表单 */
  SUB_FORM = 'subForm',
  /** 关联表单 */
  RELATED_FORM = 'relatedForm',
}

/**
 * 组件分类枚举
 */
export enum ComponentCategory {
  /** 基础组件 */
  BASIC = 'basic',
  /** 高级组件 */
  ADVANCED = 'advanced',
  /** 布局组件 */
  LAYOUT = 'layout',
  /** 展示组件 */
  DISPLAY = 'display',
  /** 业务组件 */
  BUSINESS = 'business',
  /** 自定义组件 */
  CUSTOM = 'custom',
}

/**
 * 组件分类映射
 */
export const ComponentCategoryMap: Record<ComponentCategory, string> = {
  [ComponentCategory.BASIC]: '基础组件',
  [ComponentCategory.ADVANCED]: '高级组件',
  [ComponentCategory.LAYOUT]: '布局组件',
  [ComponentCategory.DISPLAY]: '展示组件',
  [ComponentCategory.BUSINESS]: '业务组件',
  [ComponentCategory.CUSTOM]: '自定义组件',
}

/**
 * 组件名称映射
 */
export const ComponentNameMap: Record<ComponentType, string> = {
  // 基础组件
  [ComponentType.INPUT]: '单行输入',
  [ComponentType.TEXTAREA]: '多行文本',
  [ComponentType.PASSWORD]: '密码输入',
  [ComponentType.INPUT_NUMBER]: '数字输入',
  [ComponentType.SELECT]: '下拉选择',
  [ComponentType.RADIO]: '单选框',
  [ComponentType.CHECKBOX]: '复选框',
  [ComponentType.SWITCH]: '开关',
  [ComponentType.DATE_PICKER]: '日期选择',
  [ComponentType.TIME_PICKER]: '时间选择',
  [ComponentType.DATETIME_PICKER]: '日期时间',
  [ComponentType.DATE_RANGE]: '日期范围',
  [ComponentType.TIME_RANGE]: '时间范围',

  // 高级组件
  [ComponentType.CASCADER]: '级联选择',
  [ComponentType.SLIDER]: '滑块',
  [ComponentType.RATE]: '评分',
  [ComponentType.COLOR_PICKER]: '颜色选择',
  [ComponentType.UPLOAD]: '文件上传',
  [ComponentType.IMAGE_UPLOAD]: '图片上传',
  [ComponentType.EDITOR]: '富文本',
  [ComponentType.TABLE]: '动态表格',
  [ComponentType.LINKAGE_SELECT]: '联动选择',
  [ComponentType.ADDRESS]: '地址选择',

  // 布局组件
  [ComponentType.GRID]: '栅格布局',
  [ComponentType.CARD]: '卡片',
  [ComponentType.GROUP]: '分组',
  [ComponentType.TABS]: '标签页',
  [ComponentType.DIVIDER]: '分割线',
  [ComponentType.SPACE]: '空白',

  // 展示组件
  [ComponentType.TITLE]: '标题',
  [ComponentType.TEXT]: '文本',
  [ComponentType.ALERT]: '提示',
  [ComponentType.ICON]: '图标',
  [ComponentType.IMAGE]: '图片',
  [ComponentType.LINK]: '链接',

  // 业务组件
  [ComponentType.REGION_SELECT]: '省市区',
  [ComponentType.USER_SELECT]: '员工选择',
  [ComponentType.DEPARTMENT_SELECT]: '部门选择',
  [ComponentType.SIGNATURE]: '签名',
  [ComponentType.LOCATION_SELECT]: '位置选择',
  [ComponentType.BARCODE]: '条形码',
  [ComponentType.QRCODE]: '二维码',
  [ComponentType.ID_CARD]: '身份证',
  [ComponentType.PHONE]: '手机号',
  [ComponentType.EMAIL]: '邮箱',
  [ComponentType.MONEY]: '金额',
  [ComponentType.PERCENT]: '百分比',
  [ComponentType.FORMULA]: '计算公式',

  // 自定义组件
  [ComponentType.CUSTOM]: '自定义',
  [ComponentType.SUB_FORM]: '子表单',
  [ComponentType.RELATED_FORM]: '关联表单',
}

/**
 * 组件图标映射（使用 Lucide 图标名）
 */
export const ComponentIconMap: Record<ComponentType, string> = {
  // 基础组件
  [ComponentType.INPUT]: 'Type',
  [ComponentType.TEXTAREA]: 'AlignLeft',
  [ComponentType.PASSWORD]: 'Lock',
  [ComponentType.INPUT_NUMBER]: 'Hash',
  [ComponentType.SELECT]: 'ChevronDown',
  [ComponentType.RADIO]: 'CircleDot',
  [ComponentType.CHECKBOX]: 'CheckSquare',
  [ComponentType.SWITCH]: 'ToggleLeft',
  [ComponentType.DATE_PICKER]: 'Calendar',
  [ComponentType.TIME_PICKER]: 'Clock',
  [ComponentType.DATETIME_PICKER]: 'CalendarClock',
  [ComponentType.DATE_RANGE]: 'CalendarRange',
  [ComponentType.TIME_RANGE]: 'Clock',

  // 高级组件
  [ComponentType.CASCADER]: 'GitBranch',
  [ComponentType.SLIDER]: 'SlidersHorizontal',
  [ComponentType.RATE]: 'Star',
  [ComponentType.COLOR_PICKER]: 'Palette',
  [ComponentType.UPLOAD]: 'Upload',
  [ComponentType.IMAGE_UPLOAD]: 'ImagePlus',
  [ComponentType.EDITOR]: 'FileEdit',
  [ComponentType.TABLE]: 'Table',
  [ComponentType.LINKAGE_SELECT]: 'Link',
  [ComponentType.ADDRESS]: 'MapPin',

  // 布局组件
  [ComponentType.GRID]: 'LayoutGrid',
  [ComponentType.CARD]: 'CreditCard',
  [ComponentType.GROUP]: 'Layers',
  [ComponentType.TABS]: 'FolderTabs',
  [ComponentType.DIVIDER]: 'Minus',
  [ComponentType.SPACE]: 'Move',

  // 展示组件
  [ComponentType.TITLE]: 'Heading',
  [ComponentType.TEXT]: 'Type',
  [ComponentType.ALERT]: 'AlertCircle',
  [ComponentType.ICON]: 'Smile',
  [ComponentType.IMAGE]: 'Image',
  [ComponentType.LINK]: 'Link',

  // 业务组件
  [ComponentType.REGION_SELECT]: 'Map',
  [ComponentType.USER_SELECT]: 'Users',
  [ComponentType.DEPARTMENT_SELECT]: 'Building2',
  [ComponentType.SIGNATURE]: 'PenTool',
  [ComponentType.LOCATION_SELECT]: 'MapPin',
  [ComponentType.BARCODE]: 'Barcode',
  [ComponentType.QRCODE]: 'QrCode',
  [ComponentType.ID_CARD]: 'IdCard',
  [ComponentType.PHONE]: 'Phone',
  [ComponentType.EMAIL]: 'Mail',
  [ComponentType.MONEY]: 'DollarSign',
  [ComponentType.PERCENT]: 'Percent',
  [ComponentType.FORMULA]: 'Calculator',

  // 自定义组件
  [ComponentType.CUSTOM]: 'Puzzle',
  [ComponentType.SUB_FORM]: 'FileSpreadsheet',
  [ComponentType.RELATED_FORM]: 'Link2',
}

/**
 * 组件与分类映射
 */
export const ComponentCategoryRelation: Record<ComponentType, ComponentCategory> = {
  // 基础组件
  [ComponentType.INPUT]: ComponentCategory.BASIC,
  [ComponentType.TEXTAREA]: ComponentCategory.BASIC,
  [ComponentType.PASSWORD]: ComponentCategory.BASIC,
  [ComponentType.INPUT_NUMBER]: ComponentCategory.BASIC,
  [ComponentType.SELECT]: ComponentCategory.BASIC,
  [ComponentType.RADIO]: ComponentCategory.BASIC,
  [ComponentType.CHECKBOX]: ComponentCategory.BASIC,
  [ComponentType.SWITCH]: ComponentCategory.BASIC,
  [ComponentType.DATE_PICKER]: ComponentCategory.BASIC,
  [ComponentType.TIME_PICKER]: ComponentCategory.BASIC,
  [ComponentType.DATETIME_PICKER]: ComponentCategory.BASIC,
  [ComponentType.DATE_RANGE]: ComponentCategory.BASIC,
  [ComponentType.TIME_RANGE]: ComponentCategory.BASIC,

  // 高级组件
  [ComponentType.CASCADER]: ComponentCategory.ADVANCED,
  [ComponentType.SLIDER]: ComponentCategory.ADVANCED,
  [ComponentType.RATE]: ComponentCategory.ADVANCED,
  [ComponentType.COLOR_PICKER]: ComponentCategory.ADVANCED,
  [ComponentType.UPLOAD]: ComponentCategory.ADVANCED,
  [ComponentType.IMAGE_UPLOAD]: ComponentCategory.ADVANCED,
  [ComponentType.EDITOR]: ComponentCategory.ADVANCED,
  [ComponentType.TABLE]: ComponentCategory.ADVANCED,
  [ComponentType.LINKAGE_SELECT]: ComponentCategory.ADVANCED,
  [ComponentType.ADDRESS]: ComponentCategory.ADVANCED,

  // 布局组件
  [ComponentType.GRID]: ComponentCategory.LAYOUT,
  [ComponentType.CARD]: ComponentCategory.LAYOUT,
  [ComponentType.GROUP]: ComponentCategory.LAYOUT,
  [ComponentType.TABS]: ComponentCategory.LAYOUT,
  [ComponentType.DIVIDER]: ComponentCategory.LAYOUT,
  [ComponentType.SPACE]: ComponentCategory.LAYOUT,

  // 展示组件
  [ComponentType.TITLE]: ComponentCategory.DISPLAY,
  [ComponentType.TEXT]: ComponentCategory.DISPLAY,
  [ComponentType.ALERT]: ComponentCategory.DISPLAY,
  [ComponentType.ICON]: ComponentCategory.DISPLAY,
  [ComponentType.IMAGE]: ComponentCategory.DISPLAY,
  [ComponentType.LINK]: ComponentCategory.DISPLAY,

  // 业务组件
  [ComponentType.REGION_SELECT]: ComponentCategory.BUSINESS,
  [ComponentType.USER_SELECT]: ComponentCategory.BUSINESS,
  [ComponentType.DEPARTMENT_SELECT]: ComponentCategory.BUSINESS,
  [ComponentType.SIGNATURE]: ComponentCategory.BUSINESS,
  [ComponentType.LOCATION_SELECT]: ComponentCategory.BUSINESS,
  [ComponentType.BARCODE]: ComponentCategory.BUSINESS,
  [ComponentType.QRCODE]: ComponentCategory.BUSINESS,
  [ComponentType.ID_CARD]: ComponentCategory.BUSINESS,
  [ComponentType.PHONE]: ComponentCategory.BUSINESS,
  [ComponentType.EMAIL]: ComponentCategory.BUSINESS,
  [ComponentType.MONEY]: ComponentCategory.BUSINESS,
  [ComponentType.PERCENT]: ComponentCategory.BUSINESS,
  [ComponentType.FORMULA]: ComponentCategory.BUSINESS,

  // 自定义组件
  [ComponentType.CUSTOM]: ComponentCategory.CUSTOM,
  [ComponentType.SUB_FORM]: ComponentCategory.CUSTOM,
  [ComponentType.RELATED_FORM]: ComponentCategory.CUSTOM,
}

/**
 * 容器组件类型列表（可包含子组件的组件）
 */
export const ContainerComponentTypes: ComponentType[] = [
  ComponentType.GRID,
  ComponentType.CARD,
  ComponentType.GROUP,
  ComponentType.TABS,
  ComponentType.SUB_FORM,
]

/**
 * 判断是否为容器组件
 * @param type 组件类型
 * @returns 是否为容器组件
 */
export function isContainerComponent(type: ComponentType): boolean {
  return ContainerComponentTypes.includes(type)
}

/**
 * 输入型组件类型列表（可收集数据的组件）
 */
export const InputComponentTypes: ComponentType[] = [
  ComponentType.INPUT,
  ComponentType.TEXTAREA,
  ComponentType.PASSWORD,
  ComponentType.INPUT_NUMBER,
  ComponentType.SELECT,
  ComponentType.RADIO,
  ComponentType.CHECKBOX,
  ComponentType.SWITCH,
  ComponentType.DATE_PICKER,
  ComponentType.TIME_PICKER,
  ComponentType.DATETIME_PICKER,
  ComponentType.DATE_RANGE,
  ComponentType.TIME_RANGE,
  ComponentType.CASCADER,
  ComponentType.SLIDER,
  ComponentType.RATE,
  ComponentType.COLOR_PICKER,
  ComponentType.UPLOAD,
  ComponentType.IMAGE_UPLOAD,
  ComponentType.EDITOR,
  ComponentType.TABLE,
  ComponentType.LINKAGE_SELECT,
  ComponentType.ADDRESS,
  ComponentType.REGION_SELECT,
  ComponentType.USER_SELECT,
  ComponentType.DEPARTMENT_SELECT,
  ComponentType.SIGNATURE,
  ComponentType.LOCATION_SELECT,
  ComponentType.ID_CARD,
  ComponentType.PHONE,
  ComponentType.EMAIL,
  ComponentType.MONEY,
  ComponentType.PERCENT,
  ComponentType.FORMULA,
  ComponentType.RELATED_FORM,
]

/**
 * 判断是否为输入型组件
 * @param type 组件类型
 * @returns 是否为输入型组件
 */
export function isInputComponent(type: ComponentType): boolean {
  return InputComponentTypes.includes(type)
}

/**
 * 展示型组件类型列表（仅展示不收集数据的组件）
 */
export const DisplayComponentTypes: ComponentType[] = [
  ComponentType.DIVIDER,
  ComponentType.SPACE,
  ComponentType.TITLE,
  ComponentType.TEXT,
  ComponentType.ALERT,
  ComponentType.ICON,
  ComponentType.IMAGE,
  ComponentType.LINK,
  ComponentType.BARCODE,
  ComponentType.QRCODE,
]

/**
 * 判断是否为展示型组件
 * @param type 组件类型
 * @returns 是否为展示型组件
 */
export function isDisplayComponent(type: ComponentType): boolean {
  return DisplayComponentTypes.includes(type)
}

/**
 * 需要选项配置的组件类型
 */
export const OptionRequiredComponentTypes: ComponentType[] = [
  ComponentType.SELECT,
  ComponentType.RADIO,
  ComponentType.CHECKBOX,
  ComponentType.CASCADER,
  ComponentType.LINKAGE_SELECT,
]

/**
 * 判断组件是否需要选项配置
 * @param type 组件类型
 * @returns 是否需要选项配置
 */
export function isOptionRequiredComponent(type: ComponentType): boolean {
  return OptionRequiredComponentTypes.includes(type)
}

/**
 * 获取组件分类下的所有组件类型
 * @param category 组件分类
 * @returns 组件类型列表
 */
export function getComponentsByCategory(category: ComponentCategory): ComponentType[] {
  return Object.entries(ComponentCategoryRelation)
    .filter(([, cat]) => cat === category)
    .map(([type]) => type as ComponentType)
}

/**
 * 获取组件信息
 * @param type 组件类型
 * @returns 组件信息对象
 */
export function getComponentInfo(type: ComponentType) {
  return {
    type,
    name: ComponentNameMap[type] || type,
    category: ComponentCategoryRelation[type] || ComponentCategory.CUSTOM,
    categoryName: ComponentCategoryMap[ComponentCategoryRelation[type]] || '自定义组件',
    icon: ComponentIconMap[type] || 'HelpCircle',
    isContainer: isContainerComponent(type),
    isInput: isInputComponent(type),
    isDisplay: isDisplayComponent(type),
    needOptions: isOptionRequiredComponent(type),
  }
}
