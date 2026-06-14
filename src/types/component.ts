/**
 * 组件类型定义
 * 包含组件类型枚举、组件 Schema 接口、验证规则接口等
 */

import type { ComponentType } from '../enums/component'

/**
 * 组件分类
 */
export type ComponentCategory =
  | 'basic'
  | 'advanced'
  | 'layout'
  | 'business'
  | 'custom'

/**
 * 验证规则类型
 */
export type ValidationType =
  | 'required'
  | 'string'
  | 'number'
  | 'boolean'
  | 'method'
  | 'regexp'
  | 'integer'
  | 'float'
  | 'array'
  | 'object'
  | 'enum'
  | 'date'
  | 'url'
  | 'hex'
  | 'email'
  | 'any'

/**
 * 验证规则接口
 */
export interface ValidationRule {
  /** 验证类型 */
  type?: ValidationType
  /** 是否必填 */
  required?: boolean
  /** 提示信息 */
  message?: string
  /** 触发时机 */
  trigger?: 'blur' | 'change' | 'submit'
  /** 最小值 */
  min?: number
  /** 最大值 */
  max?: number
  /** 长度 */
  len?: number
  /** 正则表达式 */
  pattern?: string | RegExp
  /** 枚举值 */
  enum?: Array<string | number | boolean>
  /** 自定义验证函数 */
  validator?: string
  /** 验证器名称（用于自定义验证器） */
  validatorName?: string
}

/**
 * 组件选项接口
 */
export interface ComponentOption {
  /** 选项值 */
  value: string | number | boolean
  /** 选项标签 */
  label: string
  /** 是否禁用 */
  disabled?: boolean
  /** 子选项（级联选择器用） */
  children?: ComponentOption[]
}

/**
 * 组件基础属性接口
 */
export interface ComponentBaseProps {
  /** 组件唯一标识 */
  id: string
  /** 组件类型 */
  type: ComponentType
  /** 字段名（表单提交用） */
  field: string
  /** 标签 */
  label: string
  /** 是否隐藏 */
  hidden?: boolean
  /** 是否禁用 */
  disabled?: boolean
  /** 是否只读 */
  readonly?: boolean
  /** 默认值 */
  defaultValue?: unknown
  /** 占位符 */
  placeholder?: string
  /** 宽度 */
  width?: string
  /** 提示信息 */
  tooltip?: string
  /** 是否显示清除按钮 */
  clearable?: boolean
  /** 验证规则 */
  rules?: ValidationRule[]
  /** 组件特有配置 */
  config?: Record<string, unknown>
}

/**
 * 输入框组件属性
 */
export interface InputComponentProps extends ComponentBaseProps {
  /** 输入框类型 */
  inputType?: 'text' | 'password' | 'textarea' | 'number' | 'email' | 'url'
  /** 最大长度 */
  maxLength?: number
  /** 最小长度 */
  minLength?: number
  /** 是否显示字数统计 */
  showWordLimit?: boolean
  /** 前缀图标 */
  prefixIcon?: string
  /** 后缀图标 */
  suffixIcon?: string
  /** 文本域行数 */
  rows?: number
  /** 是否自适应高度 */
  autosize?: boolean
}

/**
 * 数字输入框组件属性
 */
export interface InputNumberComponentProps extends ComponentBaseProps {
  /** 最小值 */
  min?: number
  /** 最大值 */
  max?: number
  /** 步长 */
  step?: number
  /** 精度 */
  precision?: number
  /** 是否显示控制按钮 */
  controls?: boolean
  /** 控制按钮位置 */
  controlsPosition?: '' | 'right'
  /** 前缀 */
  prefix?: string
  /** 后缀 */
  suffix?: string
}

/**
 * 选择器组件属性
 */
export interface SelectComponentProps extends ComponentBaseProps {
  /** 选项列表 */
  options?: ComponentOption[]
  /** 是否多选 */
  multiple?: boolean
  /** 是否可筛选 */
  filterable?: boolean
  /** 是否允许创建新选项 */
  allowCreate?: boolean
  /** 是否远程搜索 */
  remote?: boolean
  /** 远程搜索方法 */
  remoteMethod?: string
  /** 占位符 */
  placeholder?: string
  /** 是否可清空 */
  clearable?: boolean
  /** 最多选择数量 */
  multipleLimit?: number
  /** 远程接口地址 */
  apiUrl?: string
  /** 远程请求参数 */
  apiParams?: Record<string, unknown>
}

/**
 * 单选框组件属性
 */
export interface RadioComponentProps extends ComponentBaseProps {
  /** 选项列表 */
  options?: ComponentOption[]
  /** 单选框组方向 */
  direction?: 'horizontal' | 'vertical'
  /** 按钮风格 */
  buttonStyle?: boolean
  /** 边框 */
  border?: boolean
}

/**
 * 复选框组件属性
 */
export interface CheckboxComponentProps extends ComponentBaseProps {
  /** 选项列表 */
  options?: ComponentOption[]
  /** 复选框组方向 */
  direction?: 'horizontal' | 'vertical'
  /** 是否显示边框 */
  border?: boolean
  /** 最小可选数量 */
  min?: number
  /** 最大可选数量 */
  max?: number
}

/**
 * 开关组件属性
 */
export interface SwitchComponentProps extends ComponentBaseProps {
  /** 激活时的值 */
  activeValue?: string | number | boolean
  /** 关闭时的值 */
  inactiveValue?: string | number | boolean
  /** 激活时的文字 */
  activeText?: string
  /** 关闭时的文字 */
  inactiveText?: string
  /** 激活时的颜色 */
  activeColor?: string
  /** 关闭时的颜色 */
  inactiveColor?: string
  /** 开关大小 */
  size?: 'large' | 'default' | 'small'
}

/**
 * 日期选择器组件属性
 */
export interface DatePickerComponentProps extends ComponentBaseProps {
  /** 日期类型 */
  dateType?:
    | 'year'
    | 'month'
    | 'date'
    | 'dates'
    | 'week'
    | 'datetime'
    | 'datetimerange'
    | 'daterange'
    | 'monthrange'
  /** 日期格式 */
  format?: string
  /** 值格式 */
  valueFormat?: string
  /** 占位符 */
  placeholder?: string
  /** 范围选择时开始日期的占位符 */
  startPlaceholder?: string
  /** 范围选择时结束日期的占位符 */
  endPlaceholder?: string
  /** 可选的最小日期 */
  minDate?: string
  /** 可选的最大日期 */
  maxDate?: string
  /** 是否显示时间 */
  showTime?: boolean
  /** 日期分隔符 */
  rangeSeparator?: string
}

/**
 * 时间选择器组件属性
 */
export interface TimePickerComponentProps extends ComponentBaseProps {
  /** 时间格式 */
  format?: string
  /** 值格式 */
  valueFormat?: string
  /** 占位符 */
  placeholder?: string
  /** 范围选择时开始时间的占位符 */
  startPlaceholder?: string
  /** 范围选择时结束时间的占位符 */
  endPlaceholder?: string
  /** 是否为范围选择 */
  isRange?: boolean
  /** 步长 */
  step?: string
  /** 最小时间 */
  minTime?: string
  /** 最大时间 */
  maxTime?: string
}

/**
 * 级联选择器组件属性
 */
export interface CascaderComponentProps extends ComponentBaseProps {
  /** 选项数据 */
  options?: ComponentOption[]
  /** 选项分隔符 */
  separator?: string
  /** 是否可清空 */
  clearable?: boolean
  /** 是否可筛选 */
  filterable?: boolean
  /** 是否多选 */
  multiple?: boolean
  /** 输入框中是否显示选中值的完整路径 */
  showAllLevels?: boolean
  /** 触发方式 */
  expandTrigger?: 'click' | 'hover'
  /** 远程接口地址 */
  apiUrl?: string
  /** 是否动态加载 */
  lazy?: boolean
  /** 动态加载方法 */
  lazyLoad?: string
}

/**
 * 滑块组件属性
 */
export interface SliderComponentProps extends ComponentBaseProps {
  /** 最小值 */
  min?: number
  /** 最大值 */
  max?: number
  /** 步长 */
  step?: number
  /** 是否显示间断点 */
  showStops?: boolean
  /** 是否显示输入框 */
  showInput?: boolean
  /** 是否显示提示信息 */
  showTooltip?: boolean
  /** 输入框尺寸 */
  inputSize?: 'large' | 'default' | 'small'
  /** 滑块大小 */
  size?: 'large' | 'default' | 'small'
  /** 是否范围选择 */
  range?: boolean
  /** 竖向显示 */
  vertical?: boolean
  /** 滑块高度（竖向时使用） */
  height?: string
}

/**
 * 评分组件属性
 */
export interface RateComponentProps extends ComponentBaseProps {
  /** 最大分值 */
  max?: number
  /** 是否允许半选 */
  allowHalf?: boolean
  /** 低阈值 */
  lowThreshold?: number
  /** 高阈值 */
  highThreshold?: number
  /** 是否显示当前分数 */
  showScore?: boolean
  /** 是否显示文本 */
  showText?: boolean
  /** 图标颜色 */
  colors?: string[]
  /** 未选中图标颜色 */
  voidColor?: string
  /** 只读时的颜色 */
  disabledVoidColor?: string
  /** 图标类名 */
  iconClasses?: string[]
  /** 未选中图标类名 */
  voidIconClass?: string
  /** 只读时的图标类名 */
  disabledVoidIconClass?: string
  /** 辅助文字 */
  texts?: string[]
  /** 辅助文字位置 */
  textColor?: string
}

/**
 * 颜色选择器组件属性
 */
export interface ColorPickerComponentProps extends ComponentBaseProps {
  /** 是否显示透明度选择 */
  showAlpha?: boolean
  /** 颜色格式 */
  colorFormat?: 'hsl' | 'hsv' | 'hex' | 'rgb'
  /** 预定义颜色 */
  predefine?: string[]
  /** 尺寸 */
  size?: 'large' | 'default' | 'small'
}

/**
 * 上传组件属性
 */
export interface UploadComponentProps extends ComponentBaseProps {
  /** 上传地址 */
  action?: string
  /** 上传类型 */
  uploadType?: 'image' | 'file' | 'video' | 'audio'
  /** 是否多选 */
  multiple?: boolean
  /** 是否显示上传列表 */
  showFileList?: boolean
  /** 是否拖拽上传 */
  drag?: boolean
  /** 接受的文件类型 */
  accept?: string
  /** 最大上传数量 */
  limit?: number
  /** 单个文件大小限制（MB） */
  maxSize?: number
  /** 上传请求头 */
  headers?: Record<string, string>
  /** 上传请求参数 */
  data?: Record<string, unknown>
  /** 文件字段名 */
  name?: string
  /** 是否携带cookie */
  withCredentials?: boolean
  /** 上传前钩子 */
  beforeUpload?: string
  /** 文件列表样式 */
  listType?: 'text' | 'picture' | 'picture-card'
  /** 上传按钮文本 */
  buttonText?: string
  /** 提示文本 */
  tipText?: string
}

/**
 * 富文本编辑器组件属性
 */
export interface EditorComponentProps extends ComponentBaseProps {
  /** 编辑器高度 */
  height?: string
  /** 编辑器模式 */
  mode?: 'default' | 'simple'
  /** 自定义工具栏 */
  toolbarKeys?: string[]
  /** 图片上传地址 */
  imageUploadUrl?: string
  /** 视频上传地址 */
  videoUploadUrl?: string
  /** 占位符 */
  placeholder?: string
}

/**
 * 表格组件属性
 */
export interface TableComponentProps extends ComponentBaseProps {
  /** 表格列配置 */
  columns?: TableColumn[]
  /** 是否可新增行 */
  addable?: boolean
  /** 是否可删除行 */
  deletable?: boolean
  /** 是否可编辑行 */
  editable?: boolean
  /** 最小行数 */
  minRows?: number
  /** 最大行数 */
  maxRows?: number
  /** 是否显示序号 */
  showIndex?: boolean
  /** 是否显示边框 */
  border?: boolean
  /** 斑马纹 */
  stripe?: boolean
}

/**
 * 表格列配置
 */
export interface TableColumn {
  /** 列唯一标识 */
  id: string
  /** 列字段 */
  field: string
  /** 列标题 */
  title: string
  /** 列宽度 */
  width?: string | number
  /** 列对齐方式 */
  align?: 'left' | 'center' | 'right'
  /** 是否必填 */
  required?: boolean
  /** 输入控件类型 */
  inputType?: ComponentType
  /** 输入控件配置 */
  inputProps?: Record<string, unknown>
  /** 是否固定 */
  fixed?: 'left' | 'right' | boolean
  /** 是否可排序 */
  sortable?: boolean
}

/**
 * 栅格布局组件属性
 */
export interface GridComponentProps extends ComponentBaseProps {
  /** 列数 */
  columns?: number
  /** 栅格间距 */
  gutter?: number
  /** 子组件列表 */
  children?: ComponentSchema[][]
}

/**
 * 卡片组件属性
 */
export interface CardComponentProps extends ComponentBaseProps {
  /** 卡片标题 */
  title?: string
  /** 是否显示阴影 */
  shadow?: 'always' | 'hover' | 'never'
  /** 子组件列表 */
  children?: ComponentSchema[]
}

/**
 * 分组组件属性
 */
export interface GroupComponentProps extends ComponentBaseProps {
  /** 分组标题 */
  title?: string
  /** 是否可折叠 */
  collapsible?: boolean
  /** 默认是否折叠 */
  defaultCollapsed?: boolean
  /** 子组件列表 */
  children?: ComponentSchema[]
}

/**
 * 标签页组件属性
 */
export interface TabsComponentProps extends ComponentBaseProps {
  /** 标签页列表 */
  tabs?: TabItem[]
  /** 标签页位置 */
  tabPosition?: 'top' | 'right' | 'bottom' | 'left'
  /** 标签类型 */
  type?: 'card' | 'border-card' | ''
  /** 当前激活的标签页 */
  activeTab?: string
}

/**
 * 标签页项
 */
export interface TabItem {
  /** 标签页唯一标识 */
  id: string
  /** 标签页名称 */
  name: string
  /** 标签页标题 */
  title: string
  /** 是否禁用 */
  disabled?: boolean
  /** 子组件列表 */
  children?: ComponentSchema[]
}

/**
 * 分割线组件属性
 */
export interface DividerComponentProps extends ComponentBaseProps {
  /** 分割线方向 */
  direction?: 'horizontal' | 'vertical'
  /** 分割线文案 */
  content?: string
  /** 分割线文案位置 */
  contentPosition?: 'left' | 'center' | 'right'
}

/**
 * 提示文字组件属性
 */
export interface AlertComponentProps extends ComponentBaseProps {
  /** 提示类型 */
  alertType?: 'success' | 'warning' | 'info' | 'error'
  /** 提示标题 */
  title?: string
  /** 提示内容 */
  description?: string
  /** 是否可关闭 */
  closable?: boolean
  /** 是否显示图标 */
  showIcon?: boolean
  /** 居中显示 */
  center?: boolean
  /** 文字是否加粗 */
  bold?: boolean
}

/**
 * 纯文本组件属性
 */
export interface TextComponentProps extends ComponentBaseProps {
  /** 文本内容 */
  content?: string
  /** 文本类型 */
  textType?: 'text' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
  /** 文本大小 */
  size?: 'small' | 'default' | 'large'
  /** 是否加粗 */
  bold?: boolean
  /** 是否删除线 */
  deleted?: boolean
  /** 是否下划线 */
  underline?: boolean
  /** 是否斜体 */
  italic?: boolean
}

/**
 * 标题组件属性
 */
export interface TitleComponentProps extends ComponentBaseProps {
  /** 标题内容 */
  content?: string
  /** 标题级别 */
  level?: 1 | 2 | 3 | 4 | 5 | 6
  /** 标题类型 */
  titleType?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
  /** 是否显示副标题 */
  showSubtitle?: boolean
  /** 副标题内容 */
  subtitle?: string
}

/**
 * 条形码组件属性
 */
export interface BarcodeComponentProps extends ComponentBaseProps {
  /** 条形码值 */
  value?: string
  /** 条形码格式 */
  format?:
    | 'CODE128'
    | 'CODE128A'
    | 'CODE128B'
    | 'CODE128C'
    | 'EAN13'
    | 'EAN8'
    | 'UPC'
    | 'CODE39'
    | 'ITF14'
    | 'MSI'
    | 'pharmacode'
    | 'codabar'
  /** 条形码宽度 */
  width?: number
  /** 条形码高度 */
  height?: number
  /** 是否显示文本 */
  displayValue?: boolean
  /** 文本位置 */
  textPosition?: 'bottom' | 'top'
  /** 文本对齐方式 */
  textAlign?: 'left' | 'center' | 'right'
  /** 边距 */
  margin?: number
  /** 背景色 */
  background?: string
  /** 线条颜色 */
  lineColor?: string
  /** 字体 */
  font?: string
  /** 字号 */
  fontSize?: number
}

/**
 * 二维码组件属性
 */
export interface QrcodeComponentProps extends ComponentBaseProps {
  /** 二维码内容 */
  value?: string
  /** 二维码尺寸 */
  size?: number
  /** 纠错级别 */
  level?: 'L' | 'M' | 'Q' | 'H'
  /** 背景色 */
  background?: string
  /** 前景色 */
  foreground?: string
  /** 是否包含边距 */
  margin?: number
  /** Logo图片地址 */
  logoSrc?: string
  /** Logo宽度 */
  logoWidth?: number
  /** Logo高度 */
  logoHeight?: number
  /** Logo是否带边框 */
  logoBorder?: boolean
  /** Logo边框颜色 */
  logoBorderColor?: string
  /** Logo圆角大小 */
  logoRadius?: number
}

/**
 * 省市区选择组件属性
 */
export interface RegionSelectComponentProps extends ComponentBaseProps {
  /** 选择级别：省、省市、省市区 */
  level?: 'province' | 'city' | 'area'
  /** 是否显示完整路径 */
  showFullPath?: boolean
  /** 分隔符 */
  separator?: string
  /** 占位符 */
  placeholder?: string
  /** 省占位符 */
  provincePlaceholder?: string
  /** 市占位符 */
  cityPlaceholder?: string
  /** 区占位符 */
  areaPlaceholder?: string
  /** 选项数据来源 */
  dataSource?: 'local' | 'remote'
  /** 远程接口地址 */
  apiUrl?: string
  /** 返回值类型 */
  valueType?: 'code' | 'name' | 'object'
}

/**
 * 员工选择组件属性
 */
export interface UserSelectComponentProps extends ComponentBaseProps {
  /** 是否多选 */
  multiple?: boolean
  /** 最大选择人数 */
  maxSelect?: number
  /** 占位符 */
  placeholder?: string
  /** 远程接口地址 */
  apiUrl?: string
  /** 请求参数 */
  apiParams?: Record<string, unknown>
  /** 是否显示部门 */
  showDepartment?: boolean
  /** 是否显示搜索框 */
  filterable?: boolean
  /** 是否可清空 */
  clearable?: boolean
  /** 已选择的用户列表 */
  selectedUsers?: unknown[]
}

/**
 * 部门选择组件属性
 */
export interface DepartmentSelectComponentProps extends ComponentBaseProps {
  /** 是否多选 */
  multiple?: boolean
  /** 最大选择数量 */
  maxSelect?: number
  /** 占位符 */
  placeholder?: string
  /** 远程接口地址 */
  apiUrl?: string
  /** 是否可清空 */
  clearable?: boolean
  /** 是否显示选择框 */
  showCheckbox?: boolean
  /** 是否默认展开所有 */
  defaultExpandAll?: boolean
  /** 是否懒加载 */
  lazy?: boolean
}

/**
 * 签名组件属性
 */
export interface SignatureComponentProps extends ComponentBaseProps {
  /** 画布宽度 */
  width?: number
  /** 画布高度 */
  height?: number
  /** 画笔颜色 */
  penColor?: string
  /** 画笔粗细 */
  penSize?: number
  /** 背景颜色 */
  backgroundColor?: string
  /** 是否显示清除按钮 */
  showClear?: boolean
  /** 是否显示确认按钮 */
  showConfirm?: boolean
  /** 清除按钮文本 */
  clearButtonText?: string
  /** 确认按钮文本 */
  confirmButtonText?: string
  /** 最小签名点数 */
  minPoints?: number
  /** 手写字体 */
  handwriting?: boolean
  /** 签名后是否可修改 */
  readonlyAfterConfirm?: boolean
}

/**
 * 位置选择组件属性
 */
export interface LocationSelectComponentProps extends ComponentBaseProps {
  /** 是否显示搜索框 */
  showSearch?: boolean
  /** 搜索占位符 */
  searchPlaceholder?: string
  /** 地图类型 */
  mapType?: 'amap' | 'baidu' | 'tencent'
  /** 默认城市 */
  defaultCity?: string
  /** 定位精度 */
  accuracy?: 'high' | 'default' | 'low'
  /** 是否显示详细地址 */
  showDetail?: boolean
  /** 返回值类型 */
  valueType?: 'address' | 'coordinate' | 'all'
  /** 远程接口地址 */
  apiUrl?: string
  /** API Key */
  apiKey?: string
}

/**
 * 组件 Schema 联合类型
 */
export type ComponentSchema =
  | InputComponentProps
  | InputNumberComponentProps
  | SelectComponentProps
  | RadioComponentProps
  | CheckboxComponentProps
  | SwitchComponentProps
  | DatePickerComponentProps
  | TimePickerComponentProps
  | CascaderComponentProps
  | SliderComponentProps
  | RateComponentProps
  | ColorPickerComponentProps
  | UploadComponentProps
  | EditorComponentProps
  | TableComponentProps
  | GridComponentProps
  | CardComponentProps
  | GroupComponentProps
  | TabsComponentProps
  | DividerComponentProps
  | AlertComponentProps
  | TextComponentProps
  | TitleComponentProps
  | BarcodeComponentProps
  | QrcodeComponentProps
  | RegionSelectComponentProps
  | UserSelectComponentProps
  | DepartmentSelectComponentProps
  | SignatureComponentProps
  | LocationSelectComponentProps

/**
 * 组件元数据接口（用于组件面板展示）
 */
export interface ComponentMeta {
  /** 组件类型 */
  type: ComponentType
  /** 组件标签 */
  label: string
  /** 组件分类 */
  category: ComponentCategory
  /** 组件图标 */
  icon: string
  /** 组件描述 */
  description?: string
  /** 是否为容器组件 */
  isContainer?: boolean
  /** 是否可拖拽 */
  draggable?: boolean
  /** 字段名前缀 */
  fieldPrefix?: string
  /** 默认配置 */
  defaultProps?: Partial<ComponentSchema>
}

/**
 * 组件分类元数据
 */
export interface ComponentCategoryMeta {
  /** 分类编码 */
  key: ComponentCategory
  /** 分类名称 */
  title: string
  /** 分类图标 */
  icon?: string
  /** 是否默认展开 */
  defaultExpand?: boolean
  /** 组件列表 */
  components: ComponentMeta[]
}
