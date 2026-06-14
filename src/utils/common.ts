/**
 * 通用工具函数
 * 包含防抖、节流、深拷贝、生成唯一ID等
 */

import { nanoid } from 'nanoid'
import {
  cloneDeep as lodashCloneDeep,
  isEqual as lodashIsEqual,
  debounce as lodashDebounce,
  throttle as lodashThrottle,
  isEmpty as lodashIsEmpty,
  isObject as lodashIsObject,
  isArray as lodashIsArray,
  isString as lodashIsString,
  isNumber as lodashIsNumber,
  isBoolean as lodashIsBoolean,
  isFunction as lodashIsFunction,
  isUndefined as lodashIsUndefined,
  isNull as lodashIsNull,
  isDate as lodashIsDate,
  pick as lodashPick,
  omit as lodashOmit,
  merge as lodashMerge,
  set as lodashSet,
  get as lodashGet,
  has as lodashHas,
  uniq as lodashUniq,
  uniqBy as lodashUniqBy,
  groupBy as lodashGroupBy,
  sortBy as lodashSortBy,
  orderBy as lodashOrderBy,
  find as lodashFind,
  findIndex as lodashFindIndex,
  filter as lodashFilter,
  map as lodashMap,
  forEach as lodashForEach,
  reduce as lodashReduce,
  some as lodashSome,
  every as lodashEvery,
  includes as lodashIncludes,
  flatten as lodashFlatten,
  flattenDeep as lodashFlattenDeep,
  compact as lodashCompact,
  size as lodashSize,
  toUpper as lodashToUpper,
  toLower as lodashToLower,
  first as lodashFirst,
  last as lodashLast,
  range as lodashRange,
  random as lodashRandom,
} from 'lodash-es'
import dayjs from 'dayjs'

// ========================================
// 类型定义
// ========================================

/**
 * 任意对象类型
 */
export type AnyObject = Record<string, unknown>

/**
 * 任意函数类型
 */
export type AnyFunction = (...args: unknown[]) => unknown

/**
 * 防抖选项
 */
export interface DebounceOptions {
  leading?: boolean
  trailing?: boolean
  maxWait?: number
}

/**
 * 节流选项
 */
export interface ThrottleOptions {
  leading?: boolean
  trailing?: boolean
}

// ========================================
// 唯一ID生成
// ========================================

/**
 * 生成唯一ID
 * @param length ID长度，默认16位
 * @returns 唯一ID字符串
 */
export function generateId(length = 16): string {
  return nanoid(length)
}

/**
 * 生成短ID（8位）
 * @returns 短ID字符串
 */
export function generateShortId(): string {
  return nanoid(8)
}

/**
 * 生成UUID格式的ID
 * @returns UUID字符串
 */
export function generateUUID(): string {
  return crypto.randomUUID()
}

/**
 * 生成带前缀的ID
 * @param prefix 前缀
 * @param length ID长度（不含前缀）
 * @returns 带前缀的ID字符串
 */
export function generatePrefixedId(prefix: string, length = 12): string {
  return `${prefix}_${nanoid(length)}`
}

// ========================================
// 防抖节流
// ========================================

/**
 * 防抖函数
 * @param func 要防抖的函数
 * @param wait 等待时间（毫秒）
 * @param options 防抖选项
 * @returns 防抖后的函数
 */
export function debounce<T extends AnyFunction>(
  func: T,
  wait: number,
  options?: DebounceOptions
): (...args: Parameters<T>) => ReturnType<T> {
  return lodashDebounce(func, wait, options) as unknown as (
    ...args: Parameters<T>
  ) => ReturnType<T>
}

/**
 * 节流函数
 * @param func 要节流的函数
 * @param wait 等待时间（毫秒）
 * @param options 节流选项
 * @returns 节流后的函数
 */
export function throttle<T extends AnyFunction>(
  func: T,
  wait: number,
  options?: ThrottleOptions
): (...args: Parameters<T>) => ReturnType<T> {
  return lodashThrottle(func, wait, options) as unknown as (
    ...args: Parameters<T>
  ) => ReturnType<T>
}

// ========================================
// 深拷贝
// ========================================

/**
 * 深拷贝对象
 * @param value 要深拷贝的值
 * @returns 深拷贝后的值
 */
export function deepClone<T>(value: T): T {
  return lodashCloneDeep(value)
}

/**
 * 比较两个值是否深度相等
 * @param value1 值1
 * @param value2 值2
 * @returns 是否相等
 */
export function deepEqual(value1: unknown, value2: unknown): boolean {
  return lodashIsEqual(value1, value2)
}

// ========================================
// 类型判断
// ========================================

/**
 * 判断是否为对象
 */
export const isObject = lodashIsObject

/**
 * 判断是否为数组
 */
export const isArray = lodashIsArray

/**
 * 判断是否为字符串
 */
export const isString = lodashIsString

/**
 * 判断是否为数字
 */
export const isNumber = lodashIsNumber

/**
 * 判断是否为布尔值
 */
export const isBoolean = lodashIsBoolean

/**
 * 判断是否为函数
 */
export const isFunction = lodashIsFunction

/**
 * 判断是否为undefined
 */
export const isUndefined = lodashIsUndefined

/**
 * 判断是否为null
 */
export const isNull = lodashIsNull

/**
 * 判断是否为日期对象
 */
export const isDate = lodashIsDate

/**
 * 判断是否为空（空对象、空数组、空字符串、null、undefined）
 */
export const isEmpty = lodashIsEmpty

/**
 * 判断是否不为空
 */
export function isNotEmpty(value: unknown): boolean {
  return !lodashIsEmpty(value)
}

// ========================================
// 对象操作
// ========================================

/**
 * 获取对象属性值
 * @param obj 对象
 * @param path 属性路径
 * @param defaultValue 默认值
 * @returns 属性值
 */
export function get<T = unknown>(
  obj: AnyObject,
  path: string | string[],
  defaultValue?: T
): T {
  return lodashGet(obj, path, defaultValue) as T
}

/**
 * 设置对象属性值
 * @param obj 对象
 * @param path 属性路径
 * @param value 属性值
 * @returns 修改后的对象
 */
export function set(obj: AnyObject, path: string | string[], value: unknown): AnyObject {
  return lodashSet(obj, path, value)
}

/**
 * 检查对象是否有指定属性
 * @param obj 对象
 * @param path 属性路径
 * @returns 是否有该属性
 */
export function has(obj: AnyObject, path: string | string[]): boolean {
  return lodashHas(obj, path)
}

/**
 * 提取对象的指定属性
 * @param obj 对象
 * @param paths 属性路径数组
 * @returns 提取后的新对象
 */
export function pick(obj: AnyObject, paths: string[]): AnyObject {
  return lodashPick(obj, paths)
}

/**
 * 排除对象的指定属性
 * @param obj 对象
 * @param paths 属性路径数组
 * @returns 排除后的新对象
 */
export function omit(obj: AnyObject, paths: string[]): AnyObject {
  return lodashOmit(obj, paths)
}

/**
 * 合并多个对象
 * @param objects 要合并的对象数组
 * @returns 合并后的对象
 */
export function merge(...objects: AnyObject[]): AnyObject {
  return lodashMerge({}, ...objects)
}

// ========================================
// 数组操作
// ========================================

/**
 * 数组去重
 */
export const uniq = lodashUniq

/**
 * 根据指定属性去重
 */
export const uniqBy = lodashUniqBy

/**
 * 数组分组
 */
export const groupBy = lodashGroupBy

/**
 * 数组排序（升序）
 */
export const sortBy = lodashSortBy

/**
 * 数组排序（自定义）
 */
export const orderBy = lodashOrderBy

/**
 * 查找数组元素
 */
export const find = lodashFind

/**
 * 查找数组元素索引
 */
export const findIndex = lodashFindIndex

/**
 * 过滤数组
 */
export const filter = lodashFilter

/**
 * 映射数组
 */
export const map = lodashMap

/**
 * 遍历数组/对象
 */
export const forEach = lodashForEach

/**
 * 数组归约
 */
export const reduce = lodashReduce

/**
 * 数组至少有一个元素满足条件
 */
export const some = lodashSome

/**
 * 数组所有元素满足条件
 */
export const every = lodashEvery

/**
 * 数组包含指定元素
 */
export const includes = lodashIncludes

/**
 * 数组扁平化（一层）
 */
export const flatten = lodashFlatten

/**
 * 数组深度扁平化
 */
export const flattenDeep = lodashFlattenDeep

/**
 * 去除数组中的假值（false, null, 0, "", undefined, NaN）
 */
export const compact = lodashCompact

/**
 * 获取集合大小
 */
export const size = lodashSize

/**
 * 获取数组第一个元素
 */
export const first = lodashFirst

/**
 * 获取数组最后一个元素
 */
export const last = lodashLast

/**
 * 生成数字范围数组
 */
export const range = lodashRange

// ========================================
// 字符串操作
// ========================================

/**
 * 转大写
 */
export const toUpper = lodashToUpper

/**
 * 转小写
 */
export const toLower = lodashToLower

/**
 * 去除字符串两端空白
 * @param str 字符串
 * @returns 去除空白后的字符串
 */
export function trim(str: string): string {
  return str?.trim() ?? ''
}

/**
 * 去除字符串左端空白
 */
export function trimStart(str: string): string {
  return str?.trimStart() ?? ''
}

/**
 * 去除字符串右端空白
 */
export function trimEnd(str: string): string {
  return str?.trimEnd() ?? ''
}

/**
 * 字符串首字母大写
 * @param str 字符串
 * @returns 首字母大写的字符串
 */
export function capitalize(str: string): string {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1)
}

/**
 * 驼峰命名转下划线命名
 * @param str 驼峰命名字符串
 * @returns 下划线命名字符串
 */
export function camelToSnake(str: string): string {
  return str.replace(/([A-Z])/g, '_$1').toLowerCase()
}

/**
 * 下划线命名转驼峰命名
 * @param str 下划线命名字符串
 * @returns 驼峰命名字符串
 */
export function snakeToCamel(str: string): string {
  return str.replace(/_([a-z])/g, (_, char) => char.toUpperCase())
}

/**
 * 字符串格式化（模板字符串替换）
 * @param template 模板字符串，使用 {0}, {1} 等占位符
 * @param args 替换参数
 * @returns 格式化后的字符串
 */
export function formatString(template: string, ...args: unknown[]): string {
  return template.replace(/{(\d+)}/g, (_, index) => String(args[Number(index)] ?? ''))
}

// ========================================
// 数字操作
// ========================================

/**
 * 生成随机数
 */
export const random = lodashRandom

/**
 * 数字四舍五入
 * @param num 数字
 * @param precision 精度（小数位数）
 * @returns 四舍五入后的数字
 */
export function round(num: number, precision = 0): number {
  const factor = Math.pow(10, precision)
  return Math.round(num * factor) / factor
}

/**
 * 数字向上取整
 */
export function ceil(num: number, precision = 0): number {
  const factor = Math.pow(10, precision)
  return Math.ceil(num * factor) / factor
}

/**
 * 数字向下取整
 */
export function floor(num: number, precision = 0): number {
  const factor = Math.pow(10, precision)
  return Math.floor(num * factor) / factor
}

/**
 * 数字范围限制
 * @param num 数字
 * @param min 最小值
 * @param max 最大值
 * @returns 限制范围内的数字
 */
export function clamp(num: number, min: number, max: number): number {
  return Math.min(Math.max(num, min), max)
}

/**
 * 数字千分位格式化
 * @param num 数字
 * @param decimals 小数位数
 * @returns 格式化后的字符串
 */
export function formatNumber(num: number, decimals = 0): string {
  return num.toLocaleString('zh-CN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

/**
 * 金额格式化
 * @param amount 金额
 * @param currency 货币符号
 * @param decimals 小数位数
 * @returns 格式化后的金额字符串
 */
export function formatMoney(amount: number, currency = '¥', decimals = 2): string {
  return `${currency}${formatNumber(amount, decimals)}`
}

/**
 * 百分比格式化
 * @param num 数字（0-1 或 0-100）
 * @param decimals 小数位数
 * @param isDecimal 是否为小数形式
 * @returns 格式化后的百分比字符串
 */
export function formatPercent(num: number, decimals = 2, isDecimal = true): string {
  const value = isDecimal ? num * 100 : num
  return `${formatNumber(value, decimals)}%`
}

// ========================================
// 日期时间操作
// ========================================

/**
 * 格式化日期
 * @param date 日期（Date对象、时间戳、字符串）
 * @param format 格式化模板，默认 YYYY-MM-DD HH:mm:ss
 * @returns 格式化后的日期字符串
 */
export function formatDate(
  date: Date | string | number | undefined | null,
  format = 'YYYY-MM-DD HH:mm:ss'
): string {
  if (!date) return ''
  return dayjs(date).format(format)
}

/**
 * 格式化日期（仅日期）
 */
export function formatDateOnly(date: Date | string | number | undefined | null): string {
  return formatDate(date, 'YYYY-MM-DD')
}

/**
 * 格式化日期（仅时间）
 */
export function formatTimeOnly(date: Date | string | number | undefined | null): string {
  return formatDate(date, 'HH:mm:ss')
}

/**
 * 获取当前时间戳（秒）
 */
export function getTimestamp(): number {
  return Math.floor(Date.now() / 1000)
}

/**
 * 获取当前毫秒级时间戳
 */
export function getTimestampMs(): number {
  return Date.now()
}

/**
 * 解析日期字符串
 * @param dateStr 日期字符串
 * @param format 解析格式
 * @returns Date对象
 */
export function parseDate(dateStr: string, format?: string): Date {
  return dayjs(dateStr, format).toDate()
}

/**
 * 判断日期是否有效
 */
export function isValidDate(date: unknown): boolean {
  return dayjs(date as string | number | Date).isValid()
}

/**
 * 获取相对时间（如：刚刚、1分钟前、1小时前等）
 * @param date 日期
 * @returns 相对时间字符串
 */
export function getRelativeTime(date: Date | string | number): string {
  const now = dayjs()
  const target = dayjs(date)
  const diffSeconds = now.diff(target, 'second')

  if (diffSeconds < 60) return '刚刚'
  if (diffSeconds < 3600) return `${Math.floor(diffSeconds / 60)}分钟前`
  if (diffSeconds < 86400) return `${Math.floor(diffSeconds / 3600)}小时前`
  if (diffSeconds < 604800) return `${Math.floor(diffSeconds / 86400)}天前`
  return formatDateOnly(date)
}

// ========================================
// 验证工具
// ========================================

/**
 * 验证手机号
 * @param phone 手机号
 * @returns 是否为有效手机号
 */
export function validatePhone(phone: string): boolean {
  return /^1[3-9]\d{9}$/.test(phone)
}

/**
 * 验证邮箱
 * @param email 邮箱
 * @returns 是否为有效邮箱
 */
export function validateEmail(email: string): boolean {
  return /^[\w-]+(\.[\w-]+)*@[\w-]+(\.[\w-]+)+$/.test(email)
}

/**
 * 验证身份证号
 * @param idCard 身份证号
 * @returns 是否为有效身份证号
 */
export function validateIdCard(idCard: string): boolean {
  return /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(idCard)
}

/**
 * 验证URL
 * @param url URL
 * @returns 是否为有效URL
 */
export function validateUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * 验证IP地址
 * @param ip IP地址
 * @returns 是否为有效IP地址
 */
export function validateIp(ip: string): boolean {
  return /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(
    ip
  )
}

/**
 * 验证是否为纯数字
 */
export function validateNumeric(str: string): boolean {
  return /^\d+$/.test(str)
}

/**
 * 验证是否为正整数
 */
export function validatePositiveInteger(num: number): boolean {
  return Number.isInteger(num) && num > 0
}

/**
 * 验证是否为负整数
 */
export function validateNegativeInteger(num: number): boolean {
  return Number.isInteger(num) && num < 0
}

/**
 * 验证是否为整数
 */
export function validateInteger(num: number): boolean {
  return Number.isInteger(num)
}

/**
 * 验证是否为小数
 */
export function validateDecimal(num: number): boolean {
  return !Number.isInteger(num) && !Number.isNaN(num)
}

// ========================================
// 颜色工具
// ========================================

/**
 * Hex颜色转RGB
 * @param hex Hex颜色值
 * @returns RGB对象或null
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null
}

/**
 * RGB颜色转Hex
 * @param r 红色值
 * @param g 绿色值
 * @param b 蓝色值
 * @returns Hex颜色值
 */
export function rgbToHex(r: number, g: number, b: number): string {
  return (
    '#' +
    [r, g, b]
      .map((x) => {
        const hex = Math.round(clamp(x, 0, 255)).toString(16)
        return hex.length === 1 ? '0' + hex : hex
      })
      .join('')
  )
}

/**
 * 获取随机颜色
 * @returns 随机Hex颜色值
 */
export function getRandomColor(): string {
  return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')
}

/**
 * 颜色变亮
 * @param color Hex颜色值
 * @param amount 亮度增量 (0-1)
 * @returns 变亮后的Hex颜色值
 */
export function lightenColor(color: string, amount: number): string {
  const rgb = hexToRgb(color)
  if (!rgb) return color
  return rgbToHex(
    clamp(rgb.r + 255 * amount, 0, 255),
    clamp(rgb.g + 255 * amount, 0, 255),
    clamp(rgb.b + 255 * amount, 0, 255)
  )
}

/**
 * 颜色变暗
 * @param color Hex颜色值
 * @param amount 暗度增量 (0-1)
 * @returns 变暗后的Hex颜色值
 */
export function darkenColor(color: string, amount: number): string {
  const rgb = hexToRgb(color)
  if (!rgb) return color
  return rgbToHex(
    clamp(rgb.r - 255 * amount, 0, 255),
    clamp(rgb.g - 255 * amount, 0, 255),
    clamp(rgb.b - 255 * amount, 0, 255)
  )
}

// ========================================
// 文件工具
// ========================================

/**
 * 格式化文件大小
 * @param bytes 文件大小（字节）
 * @param decimals 小数位数
 * @returns 格式化后的文件大小字符串
 */
export function formatFileSize(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(decimals)) + ' ' + sizes[i]
}

/**
 * 获取文件扩展名
 * @param filename 文件名
 * @returns 文件扩展名（小写）
 */
export function getFileExtension(filename: string): string {
  return filename.split('.').pop()?.toLowerCase() ?? ''
}

/**
 * 获取文件名（不含扩展名）
 * @param filename 文件名
 * @returns 文件名（不含扩展名）
 */
export function getFileNameWithoutExtension(filename: string): string {
  return filename.split('.').slice(0, -1).join('.')
}

/**
 * 判断是否为图片文件
 * @param filename 文件名
 * @returns 是否为图片
 */
export function isImageFile(filename: string): boolean {
  const ext = getFileExtension(filename)
  return ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg', 'ico'].includes(ext)
}

/**
 * 判断是否为视频文件
 */
export function isVideoFile(filename: string): boolean {
  const ext = getFileExtension(filename)
  return ['mp4', 'avi', 'mov', 'wmv', 'flv', 'mkv', 'webm'].includes(ext)
}

/**
 * 判断是否为音频文件
 */
export function isAudioFile(filename: string): boolean {
  const ext = getFileExtension(filename)
  return ['mp3', 'wav', 'flac', 'aac', 'ogg', 'wma'].includes(ext)
}

/**
 * 判断是否为文档文件
 */
export function isDocumentFile(filename: string): boolean {
  const ext = getFileExtension(filename)
  return ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'pdf', 'txt', 'csv', 'md'].includes(ext)
}

// ========================================
// 其他工具
// ========================================

/**
 * 复制文本到剪贴板
 * @param text 要复制的文本
 * @returns 是否复制成功
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.style.position = 'fixed'
    textarea.style.left = '-9999px'
    document.body.appendChild(textarea)
    textarea.select()
    try {
      document.execCommand('copy')
      return true
    } catch {
      return false
    } finally {
      document.body.removeChild(textarea)
    }
  }
}

/**
 * 休眠（延迟执行）
 * @param ms 休眠时间（毫秒）
 * @returns Promise
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * 重试函数
 * @param fn 要执行的函数
 * @param retries 重试次数
 * @param delay 重试延迟（毫秒）
 * @returns 函数执行结果
 */
export async function retry<T>(
  fn: () => Promise<T>,
  retries = 3,
  delay = 1000
): Promise<T> {
  try {
    return await fn()
  } catch (error) {
    if (retries <= 0) throw error
    await sleep(delay)
    return retry(fn, retries - 1, delay)
  }
}

/**
 * 获取对象类型
 * @param value 任意值
 * @returns 类型字符串
 */
export function getType(value: unknown): string {
  return Object.prototype.toString.call(value).slice(8, -1).toLowerCase()
}

/**
 * 安全解析JSON
 * @param str JSON字符串
 * @param defaultValue 默认值
 * @returns 解析后的对象或默认值
 */
export function safeParseJSON<T = unknown>(str: string, defaultValue?: T): T | undefined {
  try {
    return JSON.parse(str) as T
  } catch {
    return defaultValue
  }
}

/**
 * 安全序列化JSON
 * @param value 要序列化的值
 * @param indent 缩进空格数
 * @returns JSON字符串
 */
export function safeStringifyJSON(value: unknown, indent?: number): string {
  try {
    return JSON.stringify(value, null, indent)
  } catch {
    return ''
  }
}

/**
 * 循环引用安全的深拷贝
 * @param obj 要拷贝的对象
 * @param hash 哈希表（内部使用）
 * @returns 深拷贝后的对象
 */
export function deepCloneSafe<T>(obj: T, hash = new WeakMap()): T {
  if (obj === null || typeof obj !== 'object') return obj
  if (hash.has(obj as object)) return hash.get(obj as object)
  const clone = (Array.isArray(obj) ? [] : {}) as T
  hash.set(obj as object, clone)
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      ;(clone as Record<string, unknown>)[key] = deepCloneSafe(obj[key], hash)
    }
  }
  return clone
}

/**
 * 模糊搜索
 * @param text 搜索文本
 * @param query 查询关键词
 * @returns 是否匹配
 */
export function fuzzySearch(text: string, query: string): boolean {
  if (!query) return true
  const textLower = text.toLowerCase()
  const queryLower = query.toLowerCase()
  let queryIndex = 0
  for (let i = 0; i < textLower.length; i++) {
    if (textLower[i] === queryLower[queryIndex]) {
      queryIndex++
      if (queryIndex === queryLower.length) return true
    }
  }
  return false
}

/**
 * 高亮匹配文本
 * @param text 原始文本
 * @param query 查询关键词
 * @param highlightClass 高亮类名
 * @returns 带高亮标记的HTML字符串
 */
export function highlightText(text: string, query: string, highlightClass = 'highlight'): string {
  if (!query) return text
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
  return text.replace(regex, `<span class="${highlightClass}">$1</span>`)
}

// ========================================
// 浏览器相关
// ========================================

/**
 * 获取浏览器语言
 */
export function getBrowserLanguage(): string {
  return navigator.language || navigator.languages?.[0] || 'zh-CN'
}

/**
 * 滚动到页面顶部
 * @param smooth 是否平滑滚动
 */
export function scrollToTop(smooth = true): void {
  window.scrollTo({
    top: 0,
    behavior: smooth ? 'smooth' : 'auto',
  })
}

/**
 * 滚动到指定元素
 * @param element 目标元素
 * @param smooth 是否平滑滚动
 */
export function scrollToElement(element: HTMLElement, smooth = true): void {
  element.scrollIntoView({
    behavior: smooth ? 'smooth' : 'auto',
    block: 'start',
  })
}

/**
 * 下载文件
 * @param url 文件URL
 * @param filename 文件名
 */
export function downloadFile(url: string, filename?: string): void {
  const link = document.createElement('a')
  link.href = url
  if (filename) link.download = filename
  link.target = '_blank'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/**
 * 打印页面
 */
export function printPage(): void {
  window.print()
}

/**
 * 全屏切换
 * @param element 要全屏的元素，默认document.documentElement
 */
export function toggleFullscreen(element: HTMLElement = document.documentElement): void {
  if (!document.fullscreenElement) {
    element.requestFullscreen()
  } else {
    document.exitFullscreen()
  }
}

/**
 * 获取元素绝对位置
 * @param element DOM元素
 * @returns 位置信息
 */
export function getElementOffset(element: HTMLElement): { top: number; left: number } {
  const rect = element.getBoundingClientRect()
  return {
    top: rect.top + window.pageYOffset - document.documentElement.clientTop,
    left: rect.left + window.pageXOffset - document.documentElement.clientLeft,
  }
}
