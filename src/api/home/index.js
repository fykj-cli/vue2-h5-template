import { request } from '@/api/axios'

/**
 * 获取服务站点list
 * @param params
 * @returns {Promise<*>}
 */
export const getSiteList = (params) => {
  return request('/', params, 'post')
}


/**
 * 工时填报保存
 * @param params
 * @returns {Promise<*>}
 */
export const saveHour = (params) => {
  return request('/', params, 'post')
}
