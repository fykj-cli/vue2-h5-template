import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

const router = new Router({
  // mode: 'history',
  scrollBehavior (to, from, savedPosition) {
    if (to.meta.keepAlive && savedPosition) { // 如果savedPosition存在，滚动条会自动跳到记录的值的地方
      return savedPosition
    } else {
      return { x: 0, y: 0 } // savedPosition也是一个记录x轴和y轴位置的对象
    }
  },
  routes: [
    {
      path: '*',
      name: '404',
      meta: {
        title: '404',
        keepAlive: false
      },
      component: () => import('@/view/common/404')
    }, {
      path: '/',
      redirect: {
        name: 'HomeIndex'
      }
    }, {
      path: '/common/blank',
      name: 'CommonBlank',
      meta: {
        title: '登录',
        keepAlive: false
      },
      component: () => import('@/view/common/blank')
    }, {
      path: '/common/szd-blank',
      name: 'CommonSZDBlank',
      meta: {
        title: '登录',
        keepAlive: false
      },
      component: () => import('@/view/common/szd-blank')
    }, {
      path: '/common/login',
      name: 'CommonLogin',
      meta: {
        title: '登录',
        keepAlive: false
      },
      component: () => import('@/view/common/login')
    }, {
      path: '/demo/echarts',
      name: 'DemoEcharts',
      meta: {
        title: 'echarts',
        keepAlive: false
      },
      component: () => import('@/view/modules/demo/echarts')
    }, {
      path: '/home/index',
      name: 'HomeIndex',
      meta: {
        title: 'h5标题',
        keepAlive: false
      },
      component: () => import('@/view/modules/home/index')
    }, {
      path: '/home/screen',
      name: 'HomeScreen',
      meta: {
        title: '大屏',
        keepAlive: false
      },
      component: () => import('@/view/modules/home/screen')
    }
  ]
})

router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = to.meta.title
  }
  next()
})
const routerPush = router.push
router.push = path => {
  // 判断下当前路由是否就是要跳转的路由
  let curPath = ''
  if (path.constructor === Object) {
    curPath = path.path
  } else {
    curPath = path
  }
  console.log('path', router.currentRoute)
  if (router.currentRoute.path === curPath || router.currentRoute.name === curPath || router.currentRoute.fullPath === curPath) return
  return routerPush.call(router, path)
}
export default router
