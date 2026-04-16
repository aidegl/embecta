// pages/chat/chat.js
const app = getApp();

Page({
  data: {
    userInfo: {},
    messages: [
      {
        id: 1,
        type: 'ai',
        content: '你好！我是你的AI销售助手，可以帮助你进行语音记录、话术推荐、复盘分析等。有什么需要帮助的吗？',
        time: '09:00'
      }
    ],
    inputMode: 'voice', // 'voice' or 'text'
    inputText: '',
    isRecording: false,
    isAITyping: false,
    scrollToView: ''
  },

  onLoad() {
    this.setData({
      userInfo: app.globalData.userInfo || {}
    });
  },

  onInput(e) {
    this.setData({ inputText: e.detail.value });
  },

  switchToText() {
    this.setData({ inputMode: 'text' });
  },

  switchToVoice() {
    this.setData({ inputMode: 'voice' });
  },

  // 发送文字消息
  sendText() {
    const text = this.data.inputText.trim();
    if (!text) return;

    this.addMessage('user', text);
    this.setData({ inputText: '' });

    // 模拟AI回复
    this.simulateAIReply(text);
  },

  // 开始录音
  startRecord() {
    this.setData({ isRecording: true });

    // 开始录音
    wx.startRecord({
      success: (res) => {
        this.tempFilePath = res.tempFilePath;
      }
    });
  },

  // 结束录音
  endRecord() {
    this.setData({ isRecording: false });

    wx.stopRecord();

    if (this.tempFilePath) {
      // 上传语音并转文字
      this.transcribeVoice(this.tempFilePath);
    }
  },

  // 语音转文字
  async transcribeVoice(filePath) {
    wx.showLoading({ title: '正在识别...' });

    // 模拟语音转文字
    setTimeout(() => {
      wx.hideLoading();

      const mockText = '今天拜访了XX医院内分泌科张主任，他对我们的胰岛素注射笔很感兴趣...';
      this.addMessage('user', mockText);
      this.simulateAIReply(mockText);
    }, 1000);
  },

  // 添加消息
  addMessage(type, content) {
    const messages = this.data.messages;
    const newMsg = {
      id: messages.length + 1,
      type,
      content,
      time: this.getCurrentTime()
    };
    messages.push(newMsg);

    this.setData({
      messages,
      scrollToView: `msg${newMsg.id}`
    });
  },

  // 模拟AI回复
  simulateAIReply(userText) {
    this.setData({ isAITyping: true });

    setTimeout(() => {
      this.setData({ isAITyping: false });

      // 根据用户内容生成回复
      let reply = '收到！我已帮你记录了这条拜访信息。';

      if (userText.includes('话术')) {
        reply = '根据你的场景，我推荐以下话术：\n\n"张主任您好，我是英佰达的销售代表，今天来给您介绍我们最新款的胰岛素注射笔，它在便捷性和安全性方面都有很大提升..."';
      } else if (userText.includes('复盘')) {
        reply = '根据你的拜访记录，我分析出以下要点：\n\n亮点：主动介绍产品优势\n建议：可以更深入询问客户预算';
      }

      this.addMessage('ai', reply);
    }, 1500);
  },

  // 快捷操作
  quickAction(e) {
    const action = e.currentTarget.dataset.action;

    switch (action) {
      case 'record':
        this.setData({ inputMode: 'voice' });
        wx.showToast({ title: '按住下方按钮开始录音', icon: 'none' });
        break;
      case 'script':
        this.addMessage('user', '推荐话术');
        this.simulateAIReply('推荐话术');
        break;
      case 'review':
        this.addMessage('user', '复盘分析');
        this.simulateAIReply('复盘分析');
        break;
      case 'task':
        wx.showToast({ title: '创建任务功能开发中', icon: 'none' });
        break;
    }
  },

  getCurrentTime() {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  }
});