// pages/project/project.js
Page({
  data: {
    projects: [
      { id: 1, name: 'XX医院采购项目', customer: 'XX医院', status: '方案报价', progress: 80, amount: '128,000' },
      { id: 2, name: 'YY诊所设备升级', customer: 'YY诊所', status: '初次接触', progress: 20, amount: '56,000' },
      { id: 3, name: 'ZZ医院年度采购', customer: 'ZZ医院', status: '商务谈判', progress: 60, amount: '200,000' }
    ]
  },

  onLoad() {}
});