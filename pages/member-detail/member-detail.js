// 会员详情
const api = require('../../utils/api');

Page({
  data: {
    member: null,
    loading: true
  },

  onLoad(options) {
    const id = options.id;
    if (id) {
      this.loadMemberDetail(id);
    }
  },

  async loadMemberDetail(id) {
    try {
      const member = await api.get(`/members/${id}`);
      this.setData({
        member: member,
        loading: false
      });
    } catch (err) {
      console.error('加载会员详情失败:', err);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
      this.setData({ loading: false });
    }
  },

  recordConsume() {
    wx.navigateTo({
      url: '/pages/consume/consume'
    })
  }
})
