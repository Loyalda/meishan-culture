import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue')
  },
  {
    path: '/sansu',
    name: 'SanSu',
    component: () => import('../views/SanSu.vue')
  },
  {
    path: '/heritage',
    name: 'Heritage',
    component: () => import('../views/Heritage.vue')
  },
  {
    path: '/landscape',
    name: 'Landscape',
    component: () => import('../views/Landscape.vue')
  },
  {
    path: '/food',
    name: 'Food',
    component: () => import('../views/Food.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
