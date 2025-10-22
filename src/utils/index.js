import Vue from 'vue'
import $ from 'jquery'
let timeout = null

/**
 * 手机号校验
 * @param number
 * @returns {boolean}
 */
export function vailPhone (number) {
  let flag = true
  const reg = /^0?(12|13|14|15|16|17|18|19)[0-9]{9}$/
  if (!reg.test(number)) {
    flag = false
  }
  return flag
}

/**
 * 身份证校验
 * @param number
 * @returns {boolean}
 */
export function vailIdentityNo (number) {
  let flag = true
  const reg =
    /^[1-9]\d{5}(18|19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/
  if (!reg.test(number)) {
    flag = false
  }
  return flag
}

/**
 * 清除登录信息
 */
export function clearLoginInfo () {
  Vue.cookie.delete('Authorization')
  window.localStorage.removeItem('Authorization')
}

/**
 * 生成uuid
 * @param len
 * @param radix
 * @returns {string}
 */
export function uuid (len = 9, radix = 16) {
  const chars =
    '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('')
  const uuid = []
  let i
  radix = radix || chars.length

  if (len) {
    // Compact form
    for (i = 0; i < len; i++) uuid[i] = chars[0 | (Math.random() * radix)]
  } else {
    // rfc4122, version 4 form
    let r

    // rfc4122 requires these characters
    uuid[8] = uuid[13] = uuid[18] = uuid[23] = '-'
    uuid[14] = '4'

    // Fill in random data.  At i==19 set the high bits of clock sequence as
    // per rfc4122, sec. 4.1.5
    for (i = 0; i < 36; i++) {
      if (!uuid[i]) {
        r = 0 | (Math.random() * 16)
        uuid[i] = chars[i === 19 ? (r & 0x3) | 0x8 : r]
      }
    }
  }

  return uuid.join('')
}

/**
 * 获取url参数
 * @param name
 * @returns {string}
 */
export function getQueryString (name) {
  // var result = window.location.search.match(new RegExp("[\?\&]" + name + "=([^\&]+)", "i"));
  const href = window.location.href.split('#')[0]
  const result = href.match(new RegExp('[?&]' + name + '=([^&]+)', 'i'))
  if (result == null || result.length < 1) {
    return ''
  }
  return result[1]
}

/**
 * 参数拼接
 */
const parseParam = function (obj) {
  const arr = []
  for (const p in obj) {
    arr.push(encodeURIComponent(p) + '=' + encodeURIComponent(obj[p]))
  }
  return arr.join('&')
}

/**
 * 浮点型加法
 * @param arg1
 * @param arg2
 * @returns {number}
 */
export function accAdd (arg1, arg2) {
  if (isNaN(arg1)) {
    arg1 = 0
  }
  if (isNaN(arg2)) {
    arg2 = 0
  }
  arg1 = Number(arg1)
  arg2 = Number(arg2)
  let r1, r2
  try {
    r1 = arg1.toString().split('.')[1].length
  } catch (e) {
    r1 = 0
  }
  try {
    r2 = arg2.toString().split('.')[1].length
  } catch (e) {
    r2 = 0
  }
  const c = Math.abs(r1 - r2)
  const m = Math.pow(10, Math.max(r1, r2))
  if (c > 0) {
    const cm = Math.pow(10, c)
    if (r1 > r2) {
      arg1 = Number(arg1.toString().replace('.', ''))
      arg2 = Number(arg2.toString().replace('.', '')) * cm
    } else {
      arg1 = Number(arg1.toString().replace('.', '')) * cm
      arg2 = Number(arg2.toString().replace('.', ''))
    }
  } else {
    arg1 = Number(arg1.toString().replace('.', ''))
    arg2 = Number(arg2.toString().replace('.', ''))
  }
  return (arg1 + arg2) / m
}

/**
 * 浮点型减法
 * @param num1
 * @param num2
 * @returns {number}
 */
export function accSub (num1, num2) {
  if (num1 === null || num1 === undefined) {
    num1 = 0
  }
  if (num2 === null || num2 === undefined) {
    num2 = 0
  }
  var precision1 = (num1.toString().split('.')[1] || '').length
  var precision2 = (num2.toString().split('.')[1] || '').length
  var precision = Math.max(precision1, precision2)
  var result = (num1 * Math.pow(10, precision) - num2 * Math.pow(10, precision)) / Math.pow(10, precision)
  return result
}

/**
 * 解决苹果不回弹页面
 */
export function adjust () {
  const u = navigator.userAgent
  const isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/) // ios终端
  $(document).ready(function () {
    $('input').blur(function () {
      if (isIOS) {
        blurAdjust()
      }
    })
    $('select').blur(function () {
      if (isIOS) {
        blurAdjust()
      }
    })
    $('textarea').blur(function () {
      if (isIOS) {
        blurAdjust()
      }
    })
  })
}

export function blurAdjust () {
  setTimeout(function () {
    if (
      document.activeElement.tagName === 'INPUT' ||
      document.activeElement.tagName === 'SELECT' ||
      document.activeElement.tagName === 'TEXTAREA'
    ) {
      return
    }
    let result = 'pc'
    if (/(iPhone|iPad|iPod|iOS)/i.test(navigator.userAgent)) {
      // 判断iPhone|iPad|iPod|iOS
      result = 'ios'
    } else if (/(Android)/i.test(navigator.userAgent)) {
      // 判断Android
      result = 'android'
    }
    if (result === 'ios') {
      document.activeElement.scrollIntoViewIfNeeded(true)
    }
  }, 100)
}

/**
 * 防抖
 * @param fn
 * @param time
 * @returns {(function(): void)|*}
 */
function debounce (fn, time) {
  return function () {
    if (!timeout) {
      fn()
    }
    timeout = setTimeout(() => {
      clearTimeout(timeout)
      timeout = null
    }, time)
  }
}

/**
 * 节流
 * @param fn
 * @param time
 * @returns {(function(): void)|*}
 */
function throttle (fn, time) {
  // 3. 通过闭包保存一个 "节流阀" 默认为false
  let temp = false
  return function () {
    // 8.触发事件被调用 判断"节流阀" 是否为true  如果为true就直接trurn出去不做任何操作
    if (!temp) {
      // 4. 如果节流阀为false  立即将节流阀设置为true
      temp = true // 节流阀设置为true
      // 5.  开启定时器
      setTimeout(() => {
        // 6. 将外部传入的函数的执行放在setTimeout中
        fn.apply(this, arguments)
        // 7. 最后在setTimeout执行完毕后再把标记'节流阀'为false(关键)  表示可以执行下一次循环了。当定时器没有执行的时候标记永远是true，在开头被return掉
        temp = false
      }, time)
    }
  }
}
export function cardValidator  (val) {
  if (!val) {
    return false
  }
  if (val.length !== 18) {
    return false
  }
  let len = 17
  let sum = 0
  let yzArray = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]
  let codeArray = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2']
  for (let i = 0; i < len; i++) {
    sum += val[i] * yzArray[i]
  }
  let mod = sum % 11
  if (codeArray[mod] === val[17]) {
    return true
  }
  return false
}

export const sysSetting = {
  // 腾讯地图Key
  txKey: 'MPKBZ-2NPC6-VRCSC-E6E4R-TG7UZ-D3FW7',
  // 高德地图key
  gdKey: 'dc7f18072d17bb3711547004ede86b74',
  // 跳转App公共地址
  mapUrlConfig: {
    baidu: 'baidumap://map/walknavi',
    gaode: {
      ios: 'iosamap://navi',
      android: 'androidamap://viewMap'
    },
    tengxun: 'qqmap://map/marker'
  }
}

export default {
  vailPhone,
  vailIdentityNo,
  uuid,
  getQueryString,
  accAdd,
  accSub,
  adjust,
  debounce,
  throttle,
  parseParam,
  cardValidator,
  sysSetting
}
