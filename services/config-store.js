const Store = require('electron-store');

const schema = {
  thirdPartyApis: {
    type: 'array',
    default: [],
    items: {
      type: 'object',
      properties: {
        id: { type: 'string' },
        name: { type: 'string' },
        baseUrl: { type: 'string' },
        apiKey: { type: 'string' },
        type: { type: 'string' },
        model: { type: 'string' }
      }
    }
  },
  comfyUIServer: {
    type: 'string',
    default: 'http://127.0.0.1:8188'
  }
};

const store = new Store({ schema, name: 'aigc-studio-config' });

function getApis() { return store.get('thirdPartyApis', []); }
function addApi(api) {
  const apis = getApis();
  api.id = Date.now().toString();
  apis.push(api);
  store.set('thirdPartyApis', apis);
  return api;
}
function deleteApi(id) {
  const apis = getApis().filter(a => a.id !== id);
  store.set('thirdPartyApis', apis);
}
function getComfyServer() { return store.get('comfyUIServer'); }
function setComfyServer(url) { store.set('comfyUIServer', url); }

module.exports = { getApis, addApi, deleteApi, getComfyServer, setComfyServer };