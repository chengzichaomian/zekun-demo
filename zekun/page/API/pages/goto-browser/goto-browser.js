Page({
  data: {
    // 用来展示api的执行结果
    apiTimeStamp: new Date().toLocaleDateString(),
    apiResult: ''
  },
  onReady() {
    // 设置状态
    this.setData({
      apiResult: this._formatData({
        apiStatus: 'not-executed'
      })
    });
  },
  // 有效的openUrl
  gotoWalletApp: function () {
    const { _updateApiResult } = this;
    _updateApiResult('executing');
    ma.gotoBrowser({
      openUrl: 'wallet://com.example.wallet/openpayment',
      success: (res) => {
        console.log({ res });
        _updateApiResult('success', res);
      },
      fail: (err) => {
        console.log({ err });
        _updateApiResult('fail', err);
      }
    });
  },
  // 无效的openUrl
  invalidUrlGotoBrowser: function () {
    const { _updateApiResult } = this;
    _updateApiResult('executing');
    ma.gotoBrowser({
      openUrl: 'wallet://com.zekun.wallet/test',
      success: (res) => {
        console.log({ res });
        _updateApiResult('success', res);
      },
      fail: (err) => {
        console.log({ err });
        _updateApiResult('fail', err);
      }
    });
  },
  // 错误的openUrl类型
  invalidPTypeGotoBrowser: function () {
    const { _updateApiResult } = this;
    _updateApiResult('executing');
    ma.gotoBrowser({
      openUrl: 100,
      success: (res) => {
        console.log({ res });
        _updateApiResult('success', res);
      },
      fail: (err) => {
        console.log({ err });
        _updateApiResult('fail', err);
      }
    });
  },
  // 未传openUrl
  noParamGotoBrowser: function () {
    const { _updateApiResult } = this;
    _updateApiResult('executing');
    ma.gotoBrowser({
      success: (res) => {
        console.log({ res });
        _updateApiResult('success', res);
      },
      fail: (err) => {
        console.log({ err });
        _updateApiResult('fail', err);
      }
    });
  },
  _formatData(data) {
    return JSON.stringify(data, null, 2);
  },
  _updateApiResult(apiStatus, result) {
    this.setData({
      apiResult: this._formatData({
        apiStatus,
        result
      })
    });
  }
});
