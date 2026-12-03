const duration = 2000;

Page({
  data: {
    text: '点击向服务器发起请求',
    getUrl: 'http://127.0.0.1:48080/simulator/',
    postUrl: 'https://example.com/demo',
  },
  makeRequest: function () {
    var self = this;
    let server = this.data.getUrl;
    let temp = this.data.text + '\n' + '服务器地址：' + server;
    self.setData({
      loading: true,
      text: temp,
    });
    ma.request({
      url: server,
      timeout: 5000,
      header: {
        'content-type': 'application/json',
      },
      data: {},
      method: 'GET',
      success: function (res) {
        console.log(res);
        ma.showToast({
          title: '请求成功',
          icon: 'success',
          mask: true,
          duration: duration,
        });
        self.setData({
          loading: false,
        });
        console.log('request success');
      },

      fail: function (res) {
        console.log('request fail', res.errMsg);
        self.setData({
          loading: false,
        });
      },
    });
  },
  makePostRequest: function () {
    var self = this;
    let server = this.data.postUrl;
    let temp = this.data.text + '\n' + '服务器地址：' + server;
    self.setData({
      PostLoading: true,
      text: temp,
    });
    ma.request({
      url: server,
      method: 'POST',
      header: {
        'Content-type': 'application/json; charset=UTF-8',
      },
      data: {},
      success: function (res) {
        console.log(res);
        let temp = this.data.text + '\n' + 'token：' + res.data.access_token;
        self.setData({
          text: temp,
        });
        ma.showToast({
          title: '请求成功',
          icon: 'success',
          mask: true,
          duration: duration,
        });
        self.setData({
          PostLoading: false,
        });
        console.log('request success');
      },

      fail: function ({ errMsg }) {
        console.log('request fail', errMsg);
        self.setData({
          PostLoading: false,
        });
      },
    });
  },
});
