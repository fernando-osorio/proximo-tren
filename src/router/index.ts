import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
//import LineStation from '@/pages/LineStation.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    }/*,
    {
      path: '/:slugLine/:slugStation',
      name: 'line-station',
      component: LineStation,
      props: true,
    },*/
  ],
})
