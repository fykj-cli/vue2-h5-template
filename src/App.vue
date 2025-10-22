<template>
  <div id="app" class="app">
    <Trans>
      <keep-alive>
        <router-view v-if="$route.meta.keepAlive"></router-view>
      </keep-alive>
    </Trans>
    <Trans>
      <router-view v-if="!$route.meta.keepAlive"></router-view>
    </Trans>
  </div>
</template>
