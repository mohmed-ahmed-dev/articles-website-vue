import { createRouter, createWebHistory } from 'vue-router'
import TheHome from '../components/TheHome.vue'
import TheArticles from '../components/TheArticles.vue'
import ArticleDetails from '../components/ArticleDetails.vue'
import TheAbout from '../components/TheAbout.vue'
import TheContact from '../components/TheContact.vue'
import TheServices from '../components/TheServices.vue'
import ErrorPage from '../components/ErrorPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'TheHome',
      component : TheHome,
    },
    {
      path: '/articles',
      name: 'TheArticles',
      component : TheArticles
    },
    { path: '/Article/:articleId',
      name: 'ArticleDetails',
      component: ArticleDetails 
    },
    {
      path: '/about',
      name: 'TheAbout',
      component : TheAbout
    },
    {
      path: '/contact',
      name: 'TheContact',
      component : TheContact
    },
    {
      path: '/services',
      name: 'TheServices',
      component : TheServices
    },
    {
      path: '/:catchAll(.*)',
      name: 'ErrorPage',
      component : ErrorPage
    }

  ],
})


export default router

router.beforeEach((to, from, next) => {
  window.scrollTo(0, 0);
  next();
});