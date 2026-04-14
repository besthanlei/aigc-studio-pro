<template>
  <div class="page">
    <h1>ComfyUI 工作流执行器</h1>
    <button @click="selectWorkflow">📁 加载工作流 JSON</button>
    <span v-if="workflowName">{{ workflowName }}</span>
    
    <div v-if="editableParams.length">
      <div v-for="p in editableParams" :key="p.id">
        <label>{{ p.title }}</label>
        <textarea v-model="p.value" rows="3"></textarea>
      </div>
      <button @click="execute" :disabled="running">▶ 执行工作流</button>
    </div>
    
    <div class="gallery">
      <img v-for="(img, i) in results" :key="i" :src="img" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const workflowName = ref('');
const editableParams = ref([]);
const running = ref(false);
const results = ref([]);

const selectWorkflow = async () => {
  const path = await window.electronAPI.openWorkflowFile();
  if (path) {
    const data = await window.electronAPI.loadComfyWorkflow(path);
    workflowName.value = path.split(/[/\\]/).pop();
    editableParams.value = data.editableNodes.map(n => ({ ...n, value: n.currentText }));
  }
};

const execute = async () => {
  running.value = true;
  const mods = {};
  editableParams.value.forEach(p => { mods[p.id] = p.value; });
  try {
    results.value = await window.electronAPI.executeComfyWorkflow(mods);
  } catch (e) {
    alert(e.message);
  } finally {
    running.value = false;
  }
};
</script>