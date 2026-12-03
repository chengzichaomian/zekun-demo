Page({
  data: {
    network: '',
    isConnectVPN: '',
    complete: ''
  },
  getNetworkType: function () {

    ma.getNetworkType({
      success(res) {
        console.log(res);
        this.setData({
          network: res.networkType,
          isConnectVPN: res.isConnectVPN ? 'vpn开启' : 'vpn关闭',
        });
      },
      fail(res) {
        console.log(res);
        this.setData({
          network: res.errMsg,
        });
      },
      complete(res) {
        console.log(res);
        this.setData({
          complete: 'complete',
        });
      },
    });
  }
});