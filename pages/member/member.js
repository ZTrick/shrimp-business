// pages/member/member.js
const api = require('../../utils/api');

Page({
  data: {
    currentTab: 'all',
    members: {
      all: 0,
      new: 0,
      old: 0,
      dormant: 0
    },
    memberList: [],
    allMembers: []
  },

  onLoad() {
    this.loadData();
  },

  async loadData() {
    try {
      const [stats, members] = await Promise.all([
        api.get('/members/stats'),
        api.get('/members')
      ]);

      this.setData({
        members: stats,
        memberList: members,
        allMembers: members
      });
    } catch (err) {
      console.error('加载会员失败:', err);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    }
  },

  async switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ currentTab: tab });
    
    try {
      const members = await api.get(`/members?status=${tab}`);
      this.setData({ memberList: members });
    } catch (err) {
      console.error('筛选失败:', err);
    }
  },

  async onSearch(e) {
    const keyword = e.detail.value;
    
    if (!keyword) {
      this.setData({ memberList: this.data.allMembers });
      return;
    }
    
    try {
      const members = await api.get(`/members?keyword=${encodeURIComponent(keyword)}`);
      this.setData({ memberList: members });
    } catch (err) {
      console.error('搜索失败:', err);
    }
  },

  goToDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/member-detail/member-detail?id=${id}`
    });
  },

  goToAddMember() {
    wx.navigateTo({
      url: '/pages/member-add/member-add'
    });
  },

  onPullDownRefresh() {
    this.loadData().finally(() => {
      wx.stopPullDownRefresh()
    })
  }
})
