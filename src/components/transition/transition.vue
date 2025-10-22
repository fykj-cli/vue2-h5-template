<template>
  <transition
    name="fade"
    mode="out-in"
    :enter-active-class="enterAnimateName"
    :leave-active-class="leaveAnimateName"
  >
    <slot></slot>
  </transition>
</template>
<script>
export default {
  name: 'Trans',
  data () {
    return {
      enterAnimateName: '',
      leaveAnimateName: ''
    }
  },
  watch: {
    '$route' (to) {
      if (to.meta.transition) {
        this.enterAnimateName = `animate__animated ${to.meta.transition.enterAnimateName}`
        this.leaveAnimateName = `animate__animated ${to.meta.transition.leaveAnimateName}`
      } else {
        this.enterAnimateName = 'animate__animated animate__fadeIn'
        this.leaveAnimateName = 'animate__animated animate__fadeOut'
      }
    }
  }
}
</script>
<style scoped lang="scss">
.animate__animated {
  --animate-duration: 0.3s;
}
</style>
