<template>
  <div id="app">
    <Navigation />
    <router-view />
  </div>
</template>

<script setup>
import Navigation from './components/Navigation.vue';
</script>

<style>
body { margin: 0; font-family: system-ui; background: #1e1e2f; color: #fff; }
#app { display: flex; height: 100vh; }
</style>