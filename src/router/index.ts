import { createRouter, createWebHistory } from 'vue-router'
import MainLayoutView from '../views/MainLayoutView.vue'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    component: MainLayoutView,
    children: [
      {
        path: '/',
        name: 'home',
        component: HomeView
      },
      {
        path: '/cart',
        name: 'cart',
        component: () => import('./../views/CartView.vue')
      },
      {
        path: '/d/:id',
        name: 'tariff',
        component: () => import('@/views/TariffView.vue')
      },
      {
        path: '/about',
        name: 'about',
        component: () => import('../views/AboutView.vue')
      },
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/E404View.vue')
  },

]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  linkExactActiveClass: 'header__menu-link--active',
  routes: routes
})

export { routes }

export default router