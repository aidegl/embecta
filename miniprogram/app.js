// app.js
App({
  globalData: {
    userInfo: null,
    isLoggedIn: false
  },

  onLaunch() {
    this.checkLogin();
  },

  checkLogin() {
    const userInfo = wx.getStorageSync('userInfo');
    const token = wx.getStorageSync('token');

    if (userInfo && token) {
      this.globalData.userInfo = userInfo;
      this.globalData.isLoggedIn = true;
    }
  },

  // 登录
  async login() {
    const loginRes = await wx.login();
    if (!loginRes.code) return;

    const authRes = await this.code2session(loginRes.code);
    if (authRes.success) {
      this.globalData.userInfo = authRes.data;
      this.globalData.isLoggedIn = true;
      wx.setStorageSync('userInfo', authRes.data);
      wx.setStorageSync('token', authRes.data.token);
    }
    return authRes;
  },

  // 调用后端登录API
  async code2session(code) {
    return new Promise((resolve) => {
      wx.request({
        url: 'https://100000whys.cn/embecata/api/user/code2session',
        method: 'POST',
        data: { code },
        success: (res) => {
          if (res.data?.code === 200) {
            resolve({ success: true, data: res.data.data });
          } else {
            resolve({ success: false, error: res.data?.message });
          }
        },
        fail: (err) => {
          resolve({ success: false, error: err.errMsg });
        }
      });
    });
  }
});