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
  /**
   * 显示胶囊按钮
   */
  capsuleShowTrue: function () {
    const { _updateApiResult } = this;
    _updateApiResult('executing');
    ma.setCapsuleShow({
      isShow: true,
      success: (res) => {
        _updateApiResult('success', res);
      },
      fail: (err) => {
        console.log({ err });
        _updateApiResult('fail', err);
      }
    });
  },
  /**
   * 隐藏胶囊按钮
   */
  capsuleShowFalse: function () {
    const { _updateApiResult } = this;
    _updateApiResult('executing');
    ma.setCapsuleShow({
      isShow: false,
      success: (res) => {
        _updateApiResult('success', res);
      },
      fail: (err) => {
        console.log({ err });
        _updateApiResult('fail', err);
      }
    });
  },
  /**
   * 使用无效参数调用 setCapsuleShow
   */
  invalidParamSetCapsuleShow: function () {
    const { _updateApiResult } = this;
    _updateApiResult('executing');
    ma.setCapsuleShow({
      isShow: '2',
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
