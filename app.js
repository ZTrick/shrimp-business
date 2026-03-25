// app.js
App({
  onLaunch() {
    // 小程序启动时执行
    console.log('🦐 虾店通启动了')
    
    // 检查登录状态
    this.checkLogin()
  },

  checkLogin() {
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo) {
      this.globalData.userInfo = userInfo
      this.globalData.isLoggedIn = true
    }
  },

  globalData: {
    isLoggedIn: false,
    userInfo: null,
    shopInfo: null,
    baseUrl: 'https://api.shrimp-business.com' // 后端接口地址
  }
})
