import { createRouter, createWebHistory } from 'vue-router'
import DuaInfo from '@/views/DuaInfo.vue'
import type { RouteRecordRaw } from 'vue-router'
import DuaList from '@/views/DuaList.vue'

const routes: RouteRecordRaw[] = [
    {
      path: '/',
      name: 'duaList',
      component: DuaList,
    },
    {
     path: '/dua/:id',
     name: 'duaInfo',
     component: DuaInfo
    },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
