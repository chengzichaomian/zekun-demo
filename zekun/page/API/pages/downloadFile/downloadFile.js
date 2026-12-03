Page({
  data: {
    info: '',
    isPublicNet: false,
    url: '',
  },
  isPublicNetChange(e) {
    this.data.isPublicNet = e.detail.value;
  },
  format(obj) {
    return (
      '{\n' +
      Object.keys(obj)
        .map(function (key) {
          return '  ' + key + ': ' + obj[key] + ',';
        })
        .join('\n') +
      '\n' +
      '}'
    );
  },
  popdownloadFile: function () {
    let server = this.data.isPublicNet
      ? 'https://files.cnblogs.com/MolbyHome/%E6%83%B3%E6%B3%95.rar'
      : 'http://files.example.com/sample.zip';
    ma.downloadFile({
      url: server,
      timeout: 60000,
      success(res) {
        console.log(res);
        this.setData({
          info: this.format(res),
        });
        ma.showToast({
          title: '下载成功回调',
          icon: 'success',
          mask: true,
          duration: 2000,
        });
      },
      fail(err) {
        console.log(err);
        ma.showToast({
          title: err,
          icon: 'error',
          mask: true,
          duration: 2000,
        });
      },
    });
  },
  downloadFile: function () {
    ma.downloadFile({
      url: '',
      timeout: 60000,
      success: (res) => {
        console.log(res);
        this.setData({
          info: this.format(res),
        });
      },
      fail: (err) => {
        console.log(err);
        this.setData({
          info: this.format(err),
        });
      },
    });
  },

  downloadFileFromCustomUrl: function () {
    ma.downloadFile({
      url: this.data.url,
      timeout: 60000,
      success: (res) => {
        console.log(res);
        this.setData({
          info: this.format(res),
        });
      },
      fail: (err) => {
        console.log(err);
        this.setData({
          info: this.format(err),
        });
      },
    });
  },
});
