//引入组件
import transition from './transition/transition'
let components = [
  transition
]
export default {
  install (Vue) {
    //注册全局组件
    components.forEach(item => {
      Vue.component(item.name, item)
    })
  }
}
