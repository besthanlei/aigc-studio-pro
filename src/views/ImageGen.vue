<template>
  <div class="page">
    <h1>文生图 · Nano Banana</h1>
    <div class="config-row">
      <select v-model="selectedApiId">
        <option value="">-- 选择 API --</option>
        <option v-for="api in apis" :key="api.id" :value="api.id">{{ api.name }}</option>
      </select>
      <input v-model="prompt" placeholder="输入提示词..." />
      <button @click="generate" :disabled="loading">生成</button>
    </div>
    <div class="gallery">
      <div v-for="(img, i) in images" :key="i" class="img-card">
        <img :src="'data:image/png;base64,' + img" />
        <button @click="download(img)">下载</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
const apis = ref([]);
const selectedApiId = ref('');
const prompt = ref('');
const images = ref([]);
const loading = ref(false);

onMounted(async () => {
  apis.value = await window.electronAPI.getApis();
});

const generate = async () => {
  if (!selectedApiId.value || !prompt.value) return alert('请选择API并输入提示词');
  loading.value = true;
  try {
    const result = await window.electronAPI.aiGenerate(selectedApiId.value, prompt.value, { numImages: 1 });
    images.value = result;
  } catch (e) {
    alert(e.message);
  } finally {
    loading.value = false;
  }
};

const download = (base64) => {
  const link = document.createElement('a');
  link.download = 'image.png';
  link.href = 'data:image/png;base64,' + base64;
  link.click();
};
</script>

<style scoped>
.page { padding: 30px; flex: 1; }
.config-row { display: flex; gap: 12px; margin-bottom: 24px; }
input, select { flex: 1; padding: 10px; border-radius: 8px; border: none; }
button { padding: 10px 24px; background: #4a6cf7; color: white; border: none; border-radius: 8px; cursor: pointer; }
.gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px; }
.img-card { background: #2a2a40; padding: 12px; border-radius: 12px; }
.img-card img { width: 100%; border-radius: 8px; }
</style>