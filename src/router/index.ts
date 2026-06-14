import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import DesignerPage from '@/pages/DesignerPage.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
  },
  {
    path: '/designer',
    name: 'designer',
    component: DesignerPage,
  },
  {
    path: '/designer/:formId',
    name: 'designer-form',
    component: DesignerPage,
  },
  {
    path: '/features',
    name: 'features',
    component: () => import('@/pages/FeaturesPage.vue'),
  },
  {
    path: '/versions/:formId',
    name: 'versions',
    component: () => import('@/pages/VersionPage.vue'),
  },
  {
    path: '/permission/:formId',
    name: 'permission',
    component: () => import('@/pages/PermissionPage.vue'),
  },
  {
    path: '/datasource',
    name: 'datasource',
    component: () => import('@/pages/DataSourcePage.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
