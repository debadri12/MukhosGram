/* ==========================================================================
   MukhoshGram — Client helpers for the backend API (auth.js)
   ========================================================================== */

const MM = {
  api: async function (path, opts) {
    opts = opts || {};
    const token = localStorage.getItem('mm_token');
    const headers = {};
    if (opts.body !== undefined) headers['Content-Type'] = 'application/json';
    if (token) headers['Authorization'] = 'Bearer ' + token;
    const res = await fetch(path, {
      method: opts.method || 'GET',
      headers: headers,
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined
    });
    let data = null;
    try {
      data = await res.json();
    } catch (e) {
      /* non-JSON response */
    }
    if (!res.ok) {
      throw new Error((data && (data.error || data.message)) || 'Request failed: ' + res.status);
    }
    return data;
  },
  setToken: function (t) {
    if (t) localStorage.setItem('mm_token', t);
    else localStorage.removeItem('mm_token');
  },
  getToken: function () {
    return localStorage.getItem('mm_token');
  },
  clearToken: function () {
    this.setToken(null);
  },
  async getSession() {
    if (!this.getToken()) return null;
    try {
      return await this.api('/api/me');
    } catch (e) {
      this.clearToken();
      return null;
    }
  }
};

window.MM = MM;
