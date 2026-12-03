const duration = 2000;
// _XMLHttpRequest = this.XMLHttpRequest;

function showModal(title, content) {
  ma.showModal({
    title,
    content,
    showCancel: false,
  });
}

function showSuccess(title, duration) {
  ma.showToast({
    title,
    icon: 'success',
    duration,
  });
}

Page({
  onShareAppMessage() {
    return {
      title: 'Web Socket',
      path: 'packageAPI/pages/network/web-socket/web-socket',
    };
  },

  data: {
    theme: 'light',
    socketStatus: 'closed',
    wsUrl: '',
    closeCode: 1000,
    closeReason: '',
    messageToSend: '',
    errMsg: '',
    onOpenData: '',
    onCloseData: '',
    onMessageData: '',
    onErrorData: '',
    // image: '',
    // XMLHttpRequest: XMLHttpRequest
  },

  onLoad() {
    this.setData({
      theme: ma.getSystemInfoSync().theme || 'light',
    });

    if (ma.onThemeChange) {
      ma.onThemeChange(({ theme }) => {
        this.setData({ theme });
      });
    }
    const self = this;
    self.setData({
      hasLogin: true,
    });
  },

  onUnload() {
    this.closeSocket();
  },

  toggleSocket(e) {
    const turnedOn = e.detail.value;

    if (turnedOn && this.data.socketStatus === 'closed') {
      this.openSocket();
    } else if (!turnedOn ) {
      const showSuccess = true;
      this.closeSocket(showSuccess);
    }
  },

  openSocket() {
    // var socket = this.socket = new qcloud.Tunnel(tunnelUrl)

    ma.onSocketOpen((data) => {
      console.log('WebSocket 已连接');
      showModal('OnOPen', 'OnOPen');
      // showSuccess('OnOPen',5000);
      this.clearAllData();
      this.setData({
        loading: false,
        socketStatus: 'connected',
        onOpenData: JSON.stringify(data),
      });
    });

    ma.onSocketClose((data) => {
      console.log('WebSocket 已断开123');
      showModal('OnClose', 'OnClose');
      // this.clearAllData();
      this.setData({
        loading: false,
        socketStatus: 'closed',
        onCloseData: JSON.stringify(data),
      });
    });

    ma.onSocketError((error) => {
      console.error('socket error:', error);
      showModal('OnError', 'OnError');
      this.clearAllData();
      this.setData({
        loading: false,
        onErrorData: error.errMsg,
      });
    });

    // 监听服务器推送消息
    ma.onSocketMessage((message) => {
      showSuccess('收到信道消息', 500);
      console.log('socket message:', message.data);
      this.clearAllData();
      this.setData({
        loading: false,
        onMessageData: message.data,
      });
    });

    // 打开信道
    ma.connectSocket({
      url: this.data.wsUrl,
      timeout: 10000,
      success: () => {
        console.log('打开连接');
        showModal('打开连接', '打开连接');
      },
      fail: (data) => {
        console.log('error', data);
        showModal('打开失败', '打开失败');

        // showSuccess('连接失败',1000);
        this.setData({ errMsg: data.errMsg });
      },
      complete() {
        showModal('打开完成', '打开完成');
      },
    });
  },

  closeSocket() {
    
      ma.closeSocket({
        code: Number.parseInt(this.data.closeCode),
        reason: this.data.closeReason,
        success: () => {
          console.log('closesocket已断开');
          showModal('Close断开', 'Close断开');
          showSuccess('断开连接', 2000);
          this.setData({ socketStatus: 'closed' });
        },
        fail: (data) => {
          showModal('Close失败', 'Close失败');
          this.setData({ errMsg: data.errMsg });
        },
        complete() {
          showModal('Close完成', 'Close完成');
        },
      });
   
  },

  sendMessage() {
    ma.sendSocketMessage({
      data: this.data.messageToSend,
      success: () => {
        showModal('Sendok', 'Sendok');
        this.setData({ loading: false });
      },
      fail: (data) => {
        showModal('发送失败', '发送失败');
        this.setData({ errMsg: data.errMsg });
      },
      complete() {
        showModal('Send完成', 'Send完成');
      },
    });
  },

  clearAllData() {
    this.setData({
      errMsg: '',
      onOpenData: '',
      onCloseData: '',
      onMessageData: '',
      onErrorData: '',
    });
  },
});
