const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // 配置
  getApis: () => ipcRenderer.invoke('config:getApis'),
  addApi: (api) => ipcRenderer.invoke('config:addApi', api),
  deleteApi: (id) => ipcRenderer.invoke('config:deleteApi', id),
  aiGenerate: (apiId, prompt, options) => ipcRenderer.invoke('ai:generate', apiId, prompt, options),
  
  // ComfyUI
  setComfyServer: (url) => ipcRenderer.invoke('comfyui:setServer', url),
  loadComfyWorkflow: (filePath) => ipcRenderer.invoke('comfyui:loadWorkflow', filePath),
  executeComfyWorkflow: (modifications) => ipcRenderer.invoke('comfyui:executeWorkflow', modifications),
  openWorkflowFile: () => ipcRenderer.invoke('dialog:openWorkflowFile')
});