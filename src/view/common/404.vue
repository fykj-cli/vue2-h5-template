<template>
  <div class="page-404">
    <img src="~@/assets/img/common/404.png" alt="">
    <p class="des">加载失败</p>
  </div>
</template>

<script>
export default {
  data () {
    return {
      imgPath: process.env.VUE_APP_IMG
    }
  },
  created () {
    this.init()
  },
  methods: {
    init () {}
  }
}
</script>
<style lang="scss" scoped>
.page-404 {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  img {
    width: 100px;
    height: 100px;
  }
  .des {
    font-size: 20px;
    padding: 10px 0;
    font-weight: bold;
    color: #8c8c8c;
  }
}
</style>
