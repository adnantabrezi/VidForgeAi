const API_BASE = import.meta.env.VITE_API_URL || '/api';

class ApiService {
  constructor() {
    this.baseUrl = API_BASE;
  }

  getUserId() {
    let userId = localStorage.getItem('vidforge_user_id');
    if (!userId) {
      userId = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15);
      localStorage.setItem('vidforge_user_id', userId);
    }
    return userId;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': this.getUserId(),
        ...options.headers,
      },
      ...options,
    };

    if (options.body instanceof FormData) {
      delete config.headers['Content-Type'];
    }

    try {
      let logBody = '';
      if (options.body && typeof options.body === 'string') {
        try { logBody = JSON.parse(options.body); } catch(e) { logBody = options.body; }
      } else if (options.body instanceof FormData) {
        logBody = '[FormData]';
      }
      console.log(`[API REQUEST] ${config.method || 'GET'} ${url}`, logBody);
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        console.error(`[API ERROR] ${config.method || 'GET'} ${url} - Status ${response.status}`, data);
        throw new Error(data.error || `HTTP ${response.status}: ${response.statusText}`);
      }

      console.log(`[API SUCCESS] ${config.method || 'GET'} ${url}`, data);
      return data;
    } catch (error) {
      console.error(`[API FAILURE] ${config.method || 'GET'} ${url}:`, error);
      throw error;
    }
  }

  // Script Generation
  async generateScript(params) {
    return this.request('/script/generate', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  async generateVariations(scriptId, count = 3) {
    return this.request('/script/variations', {
      method: 'POST',
      body: JSON.stringify({ scriptId, count }),
    });
  }

  async getScripts() {
    return this.request('/script');
  }

  async getScript(id) {
    return this.request(`/script/${id}`);
  }

  async updateScript(id, data) {
    return this.request(`/script/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Video Creation
  async createVideo(params) {
    return this.request('/video/create', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  async getVideoStatus(id) {
    return this.request(`/video/${id}/status`);
  }

  async getVideoDownload(id) {
    return `${this.baseUrl}/video/${id}/download`;
  }

  // Media
  async uploadMedia(file) {
    const formData = new FormData();
    formData.append('file', file);
    return this.request('/media/upload', {
      method: 'POST',
      body: formData,
    });
  }

  async searchMedia(query, type = 'video') {
    return this.request(`/media/search?query=${encodeURIComponent(query)}&type=${type}`);
  }

  async downloadMedia(url, type = 'video', name = '') {
    return this.request('/media/download', {
      method: 'POST',
      body: JSON.stringify({ url, type, name }),
    });
  }

  async downloadMediaBatch(items) {
    return this.request('/media/download-batch', {
      method: 'POST',
      body: JSON.stringify({ items }),
    });
  }

  async getLocalMedia() {
    return this.request('/media/local');
  }

  async deleteLocalMedia(filename) {
    return this.request(`/media/local/${encodeURIComponent(filename)}`, {
      method: 'DELETE',
    });
  }

  async getMusic() {
    return this.request('/media/music');
  }

  // Text-to-Speech
  async generateTTS(params) {
    return this.request('/tts/generate', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  async getVoices() {
    return this.request('/tts/voices');
  }

  // Analytics
  async getPredictions(videoData) {
    return this.request('/analytics/predict', {
      method: 'POST',
      body: JSON.stringify(videoData),
    });
  }

  async optimizeContent(data) {
    return this.request('/analytics/optimize', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getBestPostingTime(platform) {
    return this.request(`/analytics/best-time?platform=${platform}`);
  }

  // Platform Export
  async resizeForPlatform(videoId, platform) {
    return this.request('/platform/resize', {
      method: 'POST',
      body: JSON.stringify({ videoId, platform }),
    });
  }

  async generateThumbnail(videoId) {
    return this.request('/platform/thumbnail', {
      method: 'POST',
      body: JSON.stringify({ videoId }),
    });
  }

  async getPlatformSpecs() {
    return this.request('/platform/specs');
  }
}

const api = new ApiService();
export default api;
