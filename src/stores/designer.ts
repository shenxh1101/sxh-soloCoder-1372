import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { ComponentSchema, ComponentBaseProps } from '@/types/component'
import type { FormSchema } from '@/types/schema'
import { ComponentType, ComponentNameMap } from '@/enums/component'
import { FormStatus } from '@/enums/form'
import {
  createComponentSchema,
  createDefaultFormSchema,
  updateComponent,
  removeComponent,
  serializeSchema,
  deserializeSchema,
} from '@/utils/schema'
import { generateId, deepClone } from '@/utils/common'

interface FormListItem {
  id: string
  name: string
  status: string
  updatedAt: string
  schema: string
}

export const useDesignerStore = defineStore(
  'designer',
  () => {
    const formSchema = ref<FormSchema | null>(null)
    const selectedComponentId = ref<string | null>(null)
    const historyStack = ref<string[]>([])
    const historyIndex = ref(-1)
    const isDirty = ref(false)
    const formList = ref<FormListItem[]>([])

    const getSelectedComponent = computed(() => {
      if (!formSchema.value || !selectedComponentId.value) return null
      return (
        formSchema.value.components.find((c) => c.id === selectedComponentId.value) ?? null
      )
    })

    const componentCount = computed(() => {
      return formSchema.value?.components.length ?? 0
    })

    const canUndo = computed(() => historyIndex.value > 0)
    const canRedo = computed(() => historyIndex.value < historyStack.value.length - 1)

    function initForm(formId?: string, formName?: string) {
      if (formId) {
        const existing = formList.value.find((f) => f.id === formId)
        if (existing) {
          const schema = deserializeSchema(existing.schema)
          if (schema) {
            formSchema.value = schema
            selectedComponentId.value = null
            historyStack.value = []
            historyIndex.value = -1
            isDirty.value = false
            pushHistory()
            return
          }
        }
      }

      const id = formId || generateId()
      const name = formName || '未命名表单'
      formSchema.value = createDefaultFormSchema(id, name)
      selectedComponentId.value = null
      historyStack.value = []
      historyIndex.value = -1
      isDirty.value = false
      pushHistory()
    }

    function addComponent(type: ComponentType) {
      if (!formSchema.value) return

      const label = ComponentNameMap[type] || type
      const component = createComponentSchema(type, label)

      pushHistory()
      formSchema.value.components.push(component)
      selectedComponentId.value = component.id
      isDirty.value = true
    }

    function selectComponent(id: string | null) {
      selectedComponentId.value = id
    }

    function updateSelectedComponent(updates: Partial<ComponentBaseProps>) {
      if (!formSchema.value || !selectedComponentId.value) return

      pushHistory()
      formSchema.value = updateComponent(
        formSchema.value,
        selectedComponentId.value,
        updates as Partial<ComponentSchema>
      )
      isDirty.value = true
    }

    function deleteComponent(id: string) {
      if (!formSchema.value) return

      pushHistory()
      formSchema.value = removeComponent(formSchema.value, id)
      if (selectedComponentId.value === id) {
        selectedComponentId.value = null
      }
      isDirty.value = true
    }

    function moveComponent(fromIndex: number, toIndex: number) {
      if (!formSchema.value) return
      if (fromIndex === toIndex) return
      if (
        fromIndex < 0 ||
        fromIndex >= formSchema.value.components.length ||
        toIndex < 0 ||
        toIndex >= formSchema.value.components.length
      ) {
        return
      }

      pushHistory()
      const components = formSchema.value.components
      const [moved] = components.splice(fromIndex, 1)
      components.splice(toIndex, 0, moved)
      isDirty.value = true
    }

    function pushHistory() {
      if (!formSchema.value) return

      const serialized = serializeSchema(formSchema.value)

      if (historyIndex.value < historyStack.value.length - 1) {
        historyStack.value = historyStack.value.slice(0, historyIndex.value + 1)
      }

      historyStack.value.push(serialized)
      historyIndex.value = historyStack.value.length - 1
    }

    function undo() {
      if (!canUndo.value) return

      historyIndex.value--
      const schema = deserializeSchema(historyStack.value[historyIndex.value])
      if (schema) {
        formSchema.value = schema
        isDirty.value = true
      }
    }

    function redo() {
      if (!canRedo.value) return

      historyIndex.value++
      const schema = deserializeSchema(historyStack.value[historyIndex.value])
      if (schema) {
        formSchema.value = schema
        isDirty.value = true
      }
    }

    function saveDraft() {
      if (!formSchema.value) return

      const serialized = serializeSchema(formSchema.value)
      const formId = formSchema.value.formId
      const formName = formSchema.value.settings.formName

      const existingIndex = formList.value.findIndex((f) => f.id === formId)
      const listItem: FormListItem = {
        id: formId,
        name: formName,
        status: FormStatus.DRAFT,
        updatedAt: new Date().toISOString(),
        schema: serialized,
      }

      if (existingIndex >= 0) {
        formList.value[existingIndex] = listItem
      } else {
        formList.value.push(listItem)
      }

      localStorage.setItem('lowcode-designer-currentForm', serialized)

      isDirty.value = false
    }

    function loadDraft(formId: string) {
      const item = formList.value.find((f) => f.id === formId)
      if (!item) return

      const schema = deserializeSchema(item.schema)
      if (schema) {
        formSchema.value = schema
        selectedComponentId.value = null
        historyStack.value = []
        historyIndex.value = -1
        isDirty.value = false
        pushHistory()
      }
    }

    return {
      formSchema,
      selectedComponentId,
      historyStack,
      historyIndex,
      isDirty,
      formList,
      getSelectedComponent,
      componentCount,
      canUndo,
      canRedo,
      initForm,
      addComponent,
      selectComponent,
      updateSelectedComponent,
      deleteComponent,
      moveComponent,
      pushHistory,
      undo,
      redo,
      saveDraft,
      loadDraft,
    }
  },
  {
    persist: {
      key: 'lowcode-designer',
      pick: ['formList'],
      serializer: {
        serialize: (value) => {
          return JSON.stringify(value)
        },
        deserialize: (value) => {
          return JSON.parse(value)
        },
      },
      afterHydrate: (ctx) => {
        const store = ctx.store as ReturnType<typeof useDesignerStore>
        const currentFormStr = localStorage.getItem('lowcode-designer-currentForm')
        if (currentFormStr) {
          const schema = deserializeSchema(currentFormStr)
          if (schema) {
            store.formSchema = schema
          }
        }
      },
    },
  }
)

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useDesignerStore, import.meta.hot))
}
