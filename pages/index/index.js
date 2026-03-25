// pages/index/index.js
const api = require('../../utils/api');

Page({
  data: {
    todayRevenue: 0,
    revenueTrend: 0,
    todayCustomers: 0,
    customerTrend: 0,
    reminders: [],
    aiSuggestion: ''
  },

  onLoad() {
    this.loadData();
  },

  onShow() {
    this.loadData();
  },

  async loadData() {
    try {
      // 并行请求
      const [todayData, reminders, aiData] = await Promise.all([
        api.get('/data/today'),
        api.get('/shop/reminders'),
        api.get('/shop/ai-suggestion')
      ]);

      this.setData({
        todayRevenue: todayData.revenue,
        revenueTrend: todayData.revenueTrend,
        todayCustomers: todayData.customers,
        customerTrend: todayData.customerTrend,
        reminders: reminders,
        aiSuggestion: aiData.suggestion
      });
    } catch (err) {
      console.error('加载数据失败:', err);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    }
  },

  goToAddMember() {
    wx.navigateTo({
      url: '/pages/member-add/member-add'
    })
  },

  goToRecordConsume() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  goToAppointment() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  goToMarketing() {
    wx.switchTab({
      url: '/pages/marketing/marketing'
    })
  },

  goToReminders() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  generateMarketing() {
    wx.switchTab({
      url: '/pages/marketing/marketing'
    })
  },

  onReminderTap(e) {
    const item = e.currentTarget.dataset.item
    console.log('点击提醒:', item)
  },

  onPullDownRefresh() {
    this.loadData().finally(() => {
      wx.stopPullDownRefresh()
    })
  }
})
