const axios = require('axios');
const fs = require('fs').promises;

class ComfyUIHandler {
  constructor(serverUrl) {
    this.baseUrl = serverUrl;
    this.clientId = Date.now().toString();
    this.currentWorkflow = null;
  }

  async loadWorkflow(filePath) {
    const content = await fs.readFile(filePath, 'utf-8');
    this.currentWorkflow = JSON.parse(content);
    const editableNodes = [];
    for (const [nodeId, node] of Object.entries(this.currentWorkflow)) {
      if (node.class_type === 'CLIPTextEncode') {
        editableNodes.push({
          id: nodeId,
          title: node._meta?.title || `提示词节点 ${nodeId}`,
          currentText: node.inputs.text
        });
      }
    }
    return { editableNodes };
  }

  async executeWorkflow(modifications) {
    if (!this.currentWorkflow) throw new Error('请先加载工作流文件');
    
    // 应用修改
    for (const [nodeId, newText] of Object.entries(modifications)) {
      if (this.currentWorkflow[nodeId] && this.currentWorkflow[nodeId].class_type === 'CLIPTextEncode') {
        this.currentWorkflow[nodeId].inputs.text = newText;
      }
    }

    const payload = { client_id: this.clientId, prompt: this.currentWorkflow };
    const { data } = await axios.post(`${this.baseUrl}/prompt`, payload);
    const promptId = data.prompt_id;

    // 轮询结果
    let attempts = 0;
    while (attempts < 120) {
      await new Promise(r => setTimeout(r, 2000));
      const historyRes = await axios.get(`${this.baseUrl}/history/${promptId}`);
      const history = historyRes.data[promptId];
      if (history && history.outputs) {
        const images = [];
        for (const nodeId in history.outputs) {
          const output = history.outputs[nodeId];
          if (output.images) {
            for (const img of output.images) {
              const imgRes = await axios.get(`${this.baseUrl}/view?filename=${img.filename}`, { responseType: 'arraybuffer' });
              const base64 = Buffer.from(imgRes.data).toString('base64');
              images.push(`data:image/png;base64,${base64}`);
            }
          }
        }
        return images;
      }
      attempts++;
    }
    throw new Error('生成超时');
  }
}

module.exports = ComfyUIHandler;