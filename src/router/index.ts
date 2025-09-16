import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import Home from '../views/task1/Home.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/users',
    name: 'About',
    component: () => import('../views/task1/Users.vue')
  }
]

const router = createRouter({
  routes,
  history: createWebHistory(),
  linkExactActiveClass: 'active',
  linkActiveClass: 'active'
})

export default router