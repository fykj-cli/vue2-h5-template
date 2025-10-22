import { request } from '@/api/axios'

/**
 * 数据字典
 * @param params
 * @returns {*}
 */
export const dict = (params) => {
  return request('/api/basic/dict/parent', params, 'get')
}

/**
 * 数据字典值
 * @param params
 * @returns {*}
 */
export const dictValue = (params) => {
  return request('/admin/dict/parent', params, 'get')
}

/**
 * 图片上传
 * @param params
 * @returns {Promise<*>}
 */
export const upload = (params) => {
  return request('/admin/oss/upload', params, 'post')
}

/**
 * 根据苏州到code获取oneCode
 * @param params
 * @returns {Promise<*>}
 */
export const getOneCodeBySzd = (params) => {
  return request('/api/sungent/user/szd/getMobile', params, 'get')
}

/**
 * 根据oneCode获取本平台token
 * @param params
 * @returns {Promise<*>}
 */
export const getTokenByCode = (params) => {
  return request('/fykj/login', params, 'post')
}

/**
 * 根据蜀山token获取本平台token
 * @param params
 * @returns {Promise<*>}
 */
export const getTokenByShuShan = (params) => {
  return request('/login/shushan', params, 'get')
}
