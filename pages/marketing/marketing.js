// pages/marketing/marketing.js
const api = require('../../utils/api');

Page({
  data: {
    activities: []
  },

  onLoad() {
    this.loadData();
  },

  async loadData() {
    try {
      const activities = await api.get('/activities');
      this.setData({ activities });
    } catch (err) {
      console.error('加载活动失败:', err);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    }
  },

  selectTemplate(e) {
    const type = e.currentTarget.dataset.type;
    console.log('选择模板:', type);
  },

  generateAI() {
    wx.showToast({
      title: 'AI生成中...',
      icon: 'loading'
    });
    setTimeout(() => {
      wx.showToast({
        title: '功能开发中',
        icon: 'none'
      });
    }, 1000);
  },

  editActivity(e) {
    const id = e.currentTarget.dataset.id;
    console.log('编辑活动:', id);
  },

  useTemplate(e) {
    const name = e.currentTarget.dataset.name;
    console.log('使用模板:', name);
  },

  onPullDownRefresh() {
    this.loadData().finally(() => {
      wx.stopPullDownRefresh()
    })
  }
})
