// pages/user/user.js
const app = getApp();

Page({
  data: {
    userInfo: {},
    stats: {
      visits: 12,
      projects: 8,
      tasks: 24
    }
  },

  onLoad() {
    this.setData({
      userInfo: app.globalData.userInfo || {}
    });
  },

  logout() {
    wx.showModal({
      title: '确认退出',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          app.globalData.userInfo = null;
          app.globalData.isLoggedIn = false;
          wx.removeStorageSync('userInfo');
          wx.removeStorageSync('token');
          wx.reLaunch({ url: '/pages/index/index' });
        }
      }
    });
  }
});