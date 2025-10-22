<template>
  <div class="bg-screen">
    <div id="index" ref="appRef" class="page-screen-common bg-screen">
      <div class="bg page-big-screen" style="pointer-events: auto;"></div>
    </div>
  </div>
</template>

<script>
import DrawMixin from '@/utils/draw-mixin'
export default {
  components: {},
  mixins: [DrawMixin],
  data () {
    return {
    }
  },
  created () {
  },
  methods: {
  }
}
</script>
<style lang="scss" scoped>
.page-big-screen {
}
</style>
