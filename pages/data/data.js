// pages/data/data.js
const api = require('../../utils/api');

Page({
  data: {
    topProducts: [],
    peakHours: [],
    weekRevenue: 0,
    revenueTrend: 0,
    customers: 0,
    customerTrend: 0,
    avgPrice: 0,
    avgPriceTrend: 0,
    repurchaseRate: 0,
    repurchaseTrend: 0,
    dormantRate: 0,
    dormantTrend: 0,
    dailyRevenue: []
  },

  onLoad() {
    this.loadData();
  },

  async loadData() {
    try {
      const data = await api.get('/data/dashboard');
      
      this.setData({
        weekRevenue: data.revenue.week,
        revenueTrend: data.revenue.trend,
        dailyRevenue: data.revenue.daily,
        customers: data.customers.week,
        customerTrend: data.customers.trend,
        avgPrice: data.avgPrice.value,
        avgPriceTrend: data.avgPrice.trend,
        repurchaseRate: data.repurchaseRate.value,
        repurchaseTrend: data.repurchaseRate.trend,
        dormantRate: data.dormantRate.value,
        dormantTrend: data.dormantRate.trend,
        topProducts: data.topProducts,
        peakHours: data.peakHours
      });
    } catch (err) {
      console.error('加载数据失败:', err);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    }
  },

  showDatePicker() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  onPullDownRefresh() {
    this.loadData().finally(() => {
      wx.stopPullDownRefresh()
    })
  }
})
