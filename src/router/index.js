import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue')
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/RegisterView.vue')
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue')
    },
    {
      path: '/users',
      name: 'users',
      component: () => import('../views/UsersView.vue')
    },
    {
      path: '/cities',
      name: 'cities',
      component: () => import('../views/CitiesView.vue')
    },
    {
      path: '/user/:id',
      name: 'user',
      component: () => import('../views/UserView.vue')
    },
    {
      path: '/dashboard',
      component: () => import('../layouts/SidebarLayout.vue'),
      redirect: '/dashboard/page1',
      children: [
        {
          path: 'page1',
          name: 'page1',
          component: () => import('../views/dashboard/Page1View.vue')
        },
        {
          path: 'page2',
          name: 'page2',
          component: () => import('../views/dashboard/Page2View.vue')
        },
        {
          path: 'page3',
          name: 'page3',
          component: () => import('../views/dashboard/Page3View.vue')
        }
      ]
    }
  ]
})

export default router
