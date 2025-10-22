<template>
  <div class="page-blank"></div>
</template>

<script>
import { getOneCodeBySzd, getTokenByCode } from '@/api/common'
export default {
  data () {
    return {
      SZDApi: window.SZDApi,
      imgPath: process.env.VUE_APP_IMG,
      pageRoot: process.env.VUE_APP_PAGE,
      code: this.$route.query.code || this.getQueryString('code') || ''
    }
  },
  created () {
    this.init()
  },
  methods: {
    init () {
      this.handleOauth()
    },
    getQueryString (name) {
      // var result = window.location.search.match(new RegExp("[\?\&]" + name + "=([^\&]+)", "i"));
      const href = window.location.href.split('#')[0]
      const result = href.match(new RegExp('[?&]' + name + '=([^&]+)', 'i'))
      if (result == null || result.length < 1) {
        return ''
      }
      return result[1]
    },
    handleOauth () {
      if (this.code) {
        this.getMobileInfo()
        // alert(this.code)
        console.log('code', this.code)
      } else {
        this.SZDApi.user.oauthWithRedirectUrl(
          'f8346e5a0e5f4c71',
          'snsapi_userinfo',
          '家门口的老年大学',
          `${this.pageRoot}/img/icon-szd.png`,
          encodeURIComponent(`${this.pageRoot}/#/common/szd-blank`)
        )
      }
    },
    async getMobileInfo () {
      const { data: res } = await getOneCodeBySzd({
        code: this.code
      })
      if (res.success) {
        await this.getToken(res.obj.oneCode, res.obj.username)
      } else {
        this.$dialog.alert({
          title: '提示',
          confirmButtonText: '我知道了',
          message: res.msg
        }).then(() => {
          this.$router.go(-1)
        })
      }
    },
    async getToken (password, username) {
      const { data: res } = await getTokenByCode({
        loginType: 'one_code',
        password: password,
        username
      })
      if (res.success) {
        window.localStorage.setItem('Authorization', `${res.obj.token_type} ${res.obj.access_token}`)
        this.$router.replace({
          path: '/home/index'
        })
      } else {
        this.$dialog.alert({
          title: '提示',
          confirmButtonText: '我知道了',
          message: res.msg
        }).then(() => {
          this.$router.go(-1)
        })
      }
    }
  }
}
</script>
