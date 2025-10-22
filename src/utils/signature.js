import wx from 'weixin-js-sdk'
import $ from 'jquery'
// 获取微信签名
export default {
  install (Vue) {
    Vue.prototype.getShare = function () {
      let url = `${process.env.VUE_APP_API}/wechat/signature/createJsapi`
      let parameter = {
        code: 'zxxy_app',
        url: window.location.href.split('#')[0]
      }
      $.ajax({
        url: url,
        async: false,
        type: 'POST',
        data: JSON.stringify(parameter),
        contentType: 'application/json',
        success: function (res) {
          const data = res || {}
          console.log('请求后的sign参数：', data)
          if (!data.success) {
            // return alert('签名失败！')
          }
          let signParam = data.obj
          // 进行校验
          wx.config({
            debug: false,
            appId: signParam.appId,
            timestamp: signParam.timestamp,
            nonceStr: signParam.nonceStr,
            signature: signParam.signature,
            jsApiList: [
              'checkJsApi',
              'updateAppMessageShareData',
              'updateTimelineShareData',
              'onMenuShareWeibo',
              'onMenuShareQZone',
              'hideMenuItems',
              'showMenuItems',
              'hideAllNonBaseMenuItem',
              'showAllNonBaseMenuItem',
              // 'translateVoice',
              // 'startRecord',
              // 'stopRecord',
              // 'onRecordEnd',
              // 'playVoice',
              // 'pauseVoice',
              // 'stopVoice',
              // 'uploadVoice',
              // 'downloadVoice',
              'chooseImage',
              'previewImage',
              'uploadImage',
              'downloadImage',
              'getNetworkType',
              'openLocation',
              'getLocation',
              'hideOptionMenu',
              'showOptionMenu',
              'scanQRCode',
              'chooseWXPay',
              // 'openProductSpecificView',
              // 'addCard',
              // 'chooseCard',
              // 'openCard',
              'closeWindow'
            ],
            openTagList: ['wx-open-launch-weapp']
          })
          wx.ready(function () {
            wx.hideOptionMenu()
            wx.hideMenuItems({
              menuList: ['menuItem:copyUrl'],
              success: function () {
                // console.log('隐藏', res)
              }
            })
          })
        }
      })
    }
  }
}
