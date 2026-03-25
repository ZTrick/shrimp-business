// pages/settings/settings.js
Page({
  data: {},

  goToShopInfo() {
    wx.showModal({
      title: '店铺信息',
      content: '店铺名称：王记炒粉店\n地址：广州市天河区\n电话：13800138000',
      showCancel: false,
      confirmText: '关闭'
    })
  },

  goToStaff() {
    wx.showToast({ 
      title: '功能开发中', 
      icon: 'none' 
    })
  },

  goToNotification() {
    wx.showToast({ 
      title: '功能开发中', 
      icon: 'none' 
    })
  },

  goToMemberCard() {
    wx.showToast({ 
      title: '功能开发中', 
      icon: 'none' 
    })
  },

  goToFeedback() {
    wx.showModal({
      title: '意见反馈',
      content: '感谢您的使用！\n\n如有建议，请联系我们：\nservice@xiaoxiami.com',
      showCancel: false,
      confirmText: '关闭'
    })
  },

  goToContact() {
    wx.showModal({
      title: '联系客服',
      content: '客服电话：400-800-8888\n工作时间：9:00-18:00',
      showCancel: false,
      confirmText: '关闭'
    })
  },

  goToAbout() {
    wx.showModal({
      title: '关于虾店通',
      content: '虾店通 v1.0.0\n\n为中小商家提供数字化工具\n帮助商家管理会员、营销获客、数据分析',
      showCancel: false,
      confirmText: '关闭'
    })
  },

  upgrade() {
    wx.showToast({ 
      title: '功能开发中', 
      icon: 'none' 
    })
  }
})
