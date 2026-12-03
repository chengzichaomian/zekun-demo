const TEST_CASES = {
  VALID: 'VALID_PARAMS',
  EMPTY: 'EMPTY_PARAMS',
  INVALID: 'INVALID_PARAMS'
};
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
  // 有效参数场景
  getLaunchOptionsSync() {
    const { _updateApiResult } = this;
    _updateApiResult('executing', TEST_CASES.VALID);
    const res = ma.getLaunchOptionsSync();
    console.log({ res });
    _updateApiResult('finished', TEST_CASES.VALID, res);
  },
  _formatData(data) {
    return JSON.stringify(data, null, 2);
  },
  _updateApiResult(apiStatus, type, result) {
    this.setData({
      apiResult: this._formatData({
        apiStatus,
        type,
        result
      })
    });
  }
});
