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
  capsuleStyle0: function () {
    const { _updateApiResult } = this;
    _updateApiResult('executing');
    ma.capsuleStyle({
      style: 0,
      success: (res) => {
        _updateApiResult('success', res);
      },
      fail: (err) => {
        console.log({ err });
        _updateApiResult('fail', err);
      }
    });
  },
  capsuleStyle1: function () {
    const { _updateApiResult } = this;
    _updateApiResult('executing');
    ma.capsuleStyle({
      style: 1,
      success: (res) => {
        _updateApiResult('success', res);
      },
      fail: (err) => {
        console.log({ err });
        _updateApiResult('fail', err);
      }
    });
  },
  capsuleStyle2: function () {
    const { _updateApiResult } = this;
    _updateApiResult('executing');
    ma.capsuleStyle({
      style: 2,
      success: (res) => {
        _updateApiResult('success', res);
      },
      fail: (err) => {
        console.log({ err });
        _updateApiResult('fail', err);
      }
    });
  },
  invalidParamCapsuleStyle: function () {
    const { _updateApiResult } = this;
    _updateApiResult('executing');
    ma.capsuleStyle({
      style: '2',
      success: (res) => {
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
