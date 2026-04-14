<template>
  <div class="page">
    <h1>设置</h1>
    <section>
      <h2>ComfyUI 服务地址</h2>
      <input v-model="comfyUrl" placeholder="http://127.0.0.1:8188" />
      <button @click="saveComfyUrl">保存</button>
    </section>
    <section>
      <h2>第三方 API</h2>
      <div class="add-api">
        <input v-model="newApi.name" placeholder="名称" />
        <input v-model="newApi.baseUrl" placeholder="URL" />
        <select v-model="newApi.type">
          <option value="openai">OpenAI格式</option>
          <option value="sdwebui">SD WebUI</option>
        </select>
        <input v-model="newApi.apiKey" placeholder="Key" type="password" />
        <input v-model="newApi.model" placeholder="模型名" />
        <button @click="addApi">添加</button>
      </div>
      <div class="api-list">
        <div v-for="api in apis" :key="api.id">
          <span>{{ api.name }} ({{ api.type }})</span>
          <button @click="deleteApi(api.id)">删除</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
const comfyUrl = ref('http://127.0.0.1:8188');
const apis = ref([]);
const newApi = ref({ name: '', baseUrl: '', type: 'openai', apiKey: '', model: '' });

onMounted(async () => {
  apis.value = await window.electronAPI.getApis();
});

const saveComfyUrl = async () => {
  await window.electronAPI.setComfyServer(comfyUrl.value);
  alert('已保存');
};

const addApi = async () => {
  const api = await window.electronAPI.addApi(newApi.value);
  apis.value.push(api);
  newApi.value = { name: '', baseUrl: '', type: 'openai', apiKey: '', model: '' };
};

const deleteApi = async (id) => {
  await window.electronAPI.deleteApi(id);
  apis.value = apis.value.filter(a => a.id !== id);
};
</script>