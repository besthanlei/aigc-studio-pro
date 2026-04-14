const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const { getApis, addApi, deleteApi } = require('../services/config-store');
const ApiGateway = require('./ipc/third-party-gateway');
const ComfyUIHandler = require('./ipc/comfyui-handler');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// ----- IPC Handlers -----

// 配置管理
ipcMain.handle('config:getApis', () => getApis());
ipcMain.handle('config:addApi', (event, api) => addApi(api));
ipcMain.handle('config:deleteApi', (event, id) => deleteApi(id));

// 通用生成接口
ipcMain.handle('ai:generate', async (event, apiId, prompt, options) => {
  const apis = getApis();
  const apiConfig = apis.find(a => a.id === apiId);
  if (!apiConfig) throw new Error('API 配置不存在');
  const gateway = new ApiGateway(apiConfig);
  return await gateway.textToImage(prompt, options);
});

// ComfyUI 相关
let comfyHandler = null;
ipcMain.handle('comfyui:setServer', (event, serverUrl) => {
  comfyHandler = new ComfyUIHandler(serverUrl);
  return true;
});
ipcMain.handle('comfyui:loadWorkflow', async (event, filePath) => {
  if (!comfyHandler) throw new Error('请先设置 ComfyUI 服务地址');
  return await comfyHandler.loadWorkflow(filePath);
});
ipcMain.handle('comfyui:executeWorkflow', async (event, modifications) => {
  if (!comfyHandler) throw new Error('请先设置 ComfyUI 服务地址');
  return await comfyHandler.executeWorkflow(modifications);
});
ipcMain.handle('dialog:openWorkflowFile', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    filters: [{ name: 'JSON', extensions: ['json'] }],
    properties: ['openFile']
  });
  return result.filePaths[0] || null;
});