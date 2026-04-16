// pages/index/index.js
const app = getApp();

Page({
  data: {
    userInfo: {},
    stats: {
      tasks: 5,
      projects: 3,
      visits: 2
    },
    projects: [
      { id: 1, name: 'XX医院采购项目', customer: 'XX医院', status: '方案报价', progress: 80 },
      { id: 2, name: 'YY诊所设备升级', customer: 'YY诊所', status: '初次接触', progress: 20 }
    ]
  },

  onLoad() {
    this.setData({
      userInfo: app.globalData.userInfo || {}
    });
    this.loadStats();
    this.loadProjects();
  },

  onShow() {
    // 每次显示时刷新数据
    this.loadStats();
  },

  async loadStats() {
    // 模拟数据，实际从API获取
    // const stats = await api.getStats();
    // this.setData({ stats });
  },

  async loadProjects() {
    // 模拟数据，实际从API获取
    // const projects = await api.getProjects({ status: 'active' });
    // this.setData({ projects });
  },

  goToChat() {
    wx.navigateTo({ url: '/pages/chat/chat' });
  },

  goToTask() {
    wx.navigateTo({ url: '/pages/task/task' });
  },

  goToProject() {
    wx.navigateTo({ url: '/pages/project/project' });
  },

  goToScript() {
    wx.showToast({ title: '话术库开发中', icon: 'none' });
  },

  goToStats() {
    wx.showToast({ title: '数据统计开发中', icon: 'none' });
  },

  goProjectDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/project/project?id=${id}` });
  }
});