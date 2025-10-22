import Vue from 'vue'
import Vuex from 'vuex'
import global from './modules/global.js'
import common from './modules/common.js'
import user from './modules/user.js'
import createPersistedState from 'vuex-persistedstate'

Vue.use(Vuex)

export default new Vuex.Store({
  ...global,
  modules: {
    common,
    user
  },
  plugins: [createPersistedState()]
})
