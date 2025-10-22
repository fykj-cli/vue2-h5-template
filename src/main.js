import Vue from 'vue'
import App from './App.vue'
import router from '@/router'
import store from '@/store'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import './utils/rem'
import 'animate.css'
import { WOW } from 'wowjs'
import wholeComponents from '@/components/index' // 自定义全局组件
import signature from './utils/signature'
import Vant from 'vant'
import 'vant/lib/index.css'
import VueCookie from 'vue-cookie'
import '@/element-ui'
import '@/icons'
import 'element-ui/lib/theme-chalk/index.css'
import '@/assets/scss/style.scss'
import '@/assets/css/iconfont.css'
import ElementUI from 'element-ui'
import VueAwesomeSwiper from 'vue-awesome-swiper'
import 'swiper/dist/css/swiper.css'
import Viewer from 'v-viewer'
import 'viewerjs/dist/viewer.css'
// import VueLazyload from 'vue-lazyload'
import elCascaderMulti from 'el-cascader-multi'
import VueAnimateNumber from 'vue-animate-number'
import isMobile from 'is-mobile'
import { message } from '@/utils/reset-message'
import VideoPlayer from 'vue-video-player'
require('video.js/dist/video-js.css')
require('vue-video-player/src/custom-theme.css')
Vue.use(VideoPlayer)
Vue.use(ElementUI)
Vue.use(signature)
Vue.use(Vant)
Vue.use(VueCookie)
Vue.use(elCascaderMulti)
Vue.use(VueAnimateNumber)
Vue.use(wholeComponents)
Vue.use(Viewer)
Vue.use(VueAwesomeSwiper)
Vue.config.productionTip = false
Vue.config.ignoredElements = ['wx-open-launch-weapp']
Vue.prototype.$message = message
Vue.prototype.$isMobile = isMobile

Vue.prototype.$wow = new WOW({
  boxClass: 'wow', // default
  animateClass: 'animated', // default
  offset: 50, // default
  mobile: false, // default
  live: false,

  // live为true时，控制台会提示：MutationObserver is not supported by your browser. & WOW.js cannot detect dom mutations, please call .sync() after loading new content.

  callback: function (box) {
    console.log('WOW: animating <' + box.tagName.toLowerCase() + '>')
  }
})

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
