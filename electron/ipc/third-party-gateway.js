const axios = require('axios');

class ApiGateway {
  constructor(config) {
    this.config = config;
  }

  async textToImage(prompt, options = {}) {
    let url = this.config.baseUrl;
    const headers = { 'Content-Type': 'application/json' };
    if (this.config.apiKey) headers['Authorization'] = `Bearer ${this.config.apiKey}`;

    let body;
    switch (this.config.type) {
      case 'openai':
        body = {
          model: this.config.model || 'dall-e-3',
          prompt,
          n: options.numImages || 1,
          size: options.imageSize === '1:1' ? '1024x1024' : '1792x1024',
          response_format: 'b64_json'
        };
        break;
      case 'sdwebui':
        url += '/sdapi/v1/txt2img';
        body = {
          prompt,
          negative_prompt: options.negativePrompt || '',
          steps: 20,
          width: 1024,
          height: 1024,
          batch_size: options.numImages || 1
        };
        break;
      default:
        throw new Error('Unsupported API type');
    }

    const response = await axios.post(url, body, { headers });
    return this.parseResponse(response.data);
  }

  parseResponse(data) {
    if (data.data && data.data[0].b64_json) return data.data.map(item => item.b64_json);
    if (data.images && Array.isArray(data.images)) return data.images;
    throw new Error('无法解析返回数据');
  }
}

module.exports = ApiGateway;