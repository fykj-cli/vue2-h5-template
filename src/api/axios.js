import Vue from 'vue'
// import router from '@/router'
import axios from 'axios'
import isMobile from 'is-mobile'
import qs from 'qs'
import { clearLoginInfo } from '@/utils'
import { Notification } from 'element-ui'
import { Toast, Dialog } from 'vant'

// 设置接口超时时间
axios.defaults.timeout = 30 * 1000
// axios.defaults.baseURL = process.env.VUE_APP_API

// http request 拦截器
axios.interceptors.request.use(
  config => {
    // 配置请求头
    // do something before request is sent
    // if (Vue.cookie.get('Authorization')) {
    //   config.headers['Authorization'] = Vue.cookie.get('Authorization') // 请求头带上token
    // }
    // localStorage.setItem('Authorization', 'bearer fcc01557-8479-4689-b7ce-0bf83a5f1ff6')
    if (window.localStorage.getItem('Authorization')) {
      config.headers['Authorization'] = window.localStorage.getItem('Authorization') // 请求头带上token
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// http response 拦截器
let errorLock = false
axios.interceptors.response.use(
  response => {
    const data = response.data
    if (data && (data.code === 401 || data.code === 40101)) {
      // 401, token失效
      clearLoginInfo()
      if (isMobile()) {
        Toast.clear()
        Dialog.confirm({
          confirmButtonText: '我知道了',
          showCancelButton: false,
          message: '请前往苏州到App进行操作！'
        }).then(() => {
          // router.push({name: 'login'})
        })
      } else {
        Vue.prototype.$message.error(data.msg)
        // router.push({name: 'login'})
      }
    }
    return response
  },
  error => {
    // 处理重复弹框，当服务不可用时，一个页面可能会调用多个接口，会出现重复弹窗，加个锁处理下
    if (errorLock) return
    errorLock = true
    if (isMobile()) {
      Toast.clear()
      Toast('当前服务不可用，请稍后再试！')
    } else {
      Notification.error({
        title: '错误',
        message: '当前服务不可用，请稍后再试！',
        onClose: () => {
          errorLock = false
        }
      })
    }
    return Promise.reject(error)
  }
)

// 封装 GET POST 请求并导出
/**
 * GET POST 封装
 * @param url
 * @param params
 * @param type
 * @param contentType
 * @returns {Promise<any>}
 */
export function request (
  url = '',
  params = {},
  type = 'POST',
  contentType = 'json'
) {
  axios.defaults.headers['Content-Type'] =
    contentType === 'json'
      ? 'application/json;charset=UTF-8'
      : (contentType === 'upload' ? 'multipart/form-data' : 'application/x-www-form-urlencoded')
  axios.defaults.baseURL = process.env.VUE_APP_API
  // 设置 url params type 的默认值
  return new Promise((resolve, reject) => {
    let promise
    if (type.toUpperCase() === 'GET') {
      promise = axios({
        url,
        params
      })
    }
    if (type.toUpperCase() === 'POST') {
      promise = axios({
        method: 'POST',
        url,
        data: ['json', 'upload'].includes(contentType) ? params : qs.stringify(params)
      })
    }
    // 处理返回
    promise.then(res => {
      resolve(res)
    }).catch(err => {
      reject(err)
    })
  })
}
