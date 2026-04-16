// pages/task/task.js
Page({
  data: {
    activeTab: 'pending',
    tasks: [
      { id: 1, title: '拜访XX医院张主任', customer: 'XX医院', dueDate: '今天', progress: 80 },
      { id: 2, title: '准备方案报价', customer: 'YY诊所', dueDate: '明天', progress: 40 },
      { id: 3, title: '电话回访意向客户', customer: 'ZZ医院', dueDate: '04-16', progress: 0 }
    ]
  },

  changeTab(e) {
    this.setData({ activeTab: e.currentTarget.dataset.tab });
  }
});