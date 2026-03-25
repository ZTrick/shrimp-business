// 网络请求封装
const config = require('./config');

/**
 * 发起网络请求
 * @param {string} url - 请求路径（不含apiBase）
 * @param {object} options - 请求选项
 */
function request(url, options = {}) {
  const { method = 'GET', data = {} } = options;
  
  return new Promise((resolve, reject) => {
    wx.request({
      url: config.apiBase + url,
      method,
      data,
      header: {
        'Content-Type': 'application/json'
      },
      success: (res) => {
        if (res.data.code === 0) {
          resolve(res.data.data);
        } else {
          reject(res.data);
        }
      },
      fail: (err) => {
        console.error('请求失败:', err);
        reject(err);
      }
    });
  });
}

module.exports = {
  request,
  
  // 快捷方法
  get: (url) => request(url, { method: 'GET' }),
  post: (url, data) => request(url, { method: 'POST', data }),
  put: (url, data) => request(url, { method: 'PUT', data }),
  del: (url) => request(url, { method: 'DELETE' })
};
