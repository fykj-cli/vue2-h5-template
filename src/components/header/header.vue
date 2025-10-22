<template>
  <div class="common-header animate__animated animate__fadeIn f-pr">
    <span class="fsz-32">{{ title }}</span>
    <img v-if="showBack" src="~@/assets/img/common/back-arrow.png" class="arrow-img" alt="" @click="goBack()">
  </div>
</template>

<script>
export default {
  data () {
    return {
      imgPath: process.env.VUE_APP_IMG,
      showBack: true,
      title: ''
    }
  },
  watch: {
    $route () {
      this.title = this.$route.meta.title
      this.showBack = this.$route.meta.needBack !== false
    }
  },
  created () {
    this.init()
  },
  methods: {
    init () {},
    goBack () {
      this.$router.go(-1)
    }
  }
}
</script>
<style lang="scss" scoped>
.common-header {
  width: 100%;
  height: px2rem(88);
  line-height: px2rem(88);
  text-align: center;
  color: #ffffff;
  background: #428bca;
  .arrow-img {
    position: absolute;
    top: 50%;
    left: px2rem(16);
    margin-top: px2rem(-28);
    width: px2rem(56);
    height: px2rem(56);
    display: block;
  }
}
</style>
