<template>
  <div class="page-blank"></div>
</template>

<script>
import { getTokenByShuShan } from '@/api/common'
export default {
  data () {
    return {
      imgPath: process.env.VUE_APP_IMG,
      token: this.$route.query.token || this.getQueryString('token') || ''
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
      if (!this.token) {
        return this.$dialog.alert({
          title: '提示',
          confirmButtonText: '我知道了',
          message: '未获取到登录信息'
        }).then(() => {
          this.$router.go(-1)
        })
      } else {
        // 调用api,存储token
        this.toggleToken(this.token)
      }
    },
    async toggleToken (token) {
      const { data: res } = await getTokenByShuShan({ token })
      if (res.success) {
        window.localStorage.setItem('Authorization', `${res.obj.token_type} ${res.obj.access_token}`)
        window.location.replace('#/home/index')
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
