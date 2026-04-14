<template>
  <nav class="sidebar">
    <h2>AIGC Studio</h2>
    <router-link to="/image">🖼️ 文生图</router-link>
    <router-link to="/video">🎬 图生视频</router-link>
    <router-link to="/panorama">🌍 360全景</router-link>
    <router-link to="/storyboard">📖 分镜图</router-link>
    <router-link to="/multiview">👤 多视图</router-link>
    <router-link to="/comfyui">🎮 ComfyUI</router-link>
    <router-link to="/settings">⚙️ 设置</router-link>
  </nav>
</template>

<style scoped>
.sidebar {
  width: 200px;
  background: #25253a;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.sidebar a {
  color: #a0a0c0;
  text-decoration: none;
  padding: 10px;
  border-radius: 8px;
  transition: 0.2s;
}
.sidebar a:hover, .sidebar a.router-link-active {
  background: #3a3a5c;
  color: white;
}
</style>