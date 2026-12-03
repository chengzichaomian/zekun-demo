const TEST_CASES = {
  VALID: 'VALID_PARAMS',
  EMPTY: 'EMPTY_PARAMS',
  INVALID: 'INVALID_PARAMS'
};
Page({
  data: {
    // 用来展示api的执行结果
    apiTimeStamp: new Date().toLocaleDateString(),
    apiResult: '',
    // 这里定义需要录入到对象的属性字段默认值
    navigateToMiniProgramData: {
      appId: ''
    },
    navigateToMiniProgramDataInputs: [
      {
        prop: 'appId', // 属性名
        label: 'appId', // 输入框标签提示
        type: 'text', // 输入框类型
        placeholder: '目标小程序的 appID'
      },
      {
        prop: 'path', // 属性名
        label: 'path', // 输入框标签提示
        type: 'text', // 输入框类型
        placeholder: '打开的页面路径，空为首页'
      },
      {
        prop: 'params', // 属性名
        label: 'params', // 输入框标签提示
        type: 'text', // 输入框类型
        placeholder: '允许传递参数到目标小程序'
      }
    ]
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
  navigateToMiniProgram() {
    const { _updateApiResult } = this;
    const { navigateToMiniProgramData } = this.data;
    _updateApiResult('executing', TEST_CASES.VALID);
    console.log({ navigateToMiniProgramData });
    ma.navigateToMiniProgram({
      ...navigateToMiniProgramData,
      success(res) {
        _updateApiResult('success', TEST_CASES.VALID, res);
        console.log({ res });
      },
      fail(err) {
        _updateApiResult('fail', TEST_CASES.VALID, err);
        console.log({ err });
      }
    });
  },
  noParamsNavigateToMiniProgram() {
    const { _updateApiResult } = this;
    _updateApiResult('executing', TEST_CASES.EMPTY);
    ma.navigateToMiniProgram({
      success(res) {
        _updateApiResult('success', TEST_CASES.EMPTY, res);
        console.log({ res });
      },
      fail(err) {
        _updateApiResult('fail', TEST_CASES.EMPTY, err);
        console.log({ err });
      }
    });
  },
  invalidParamsNavigateToMiniProgram() {
    const { _updateApiResult } = this;
    _updateApiResult('executing', TEST_CASES.INVALID);
    ma.navigateToMiniProgram({
      appId: 12345,
      success(res) {
        _updateApiResult('success', TEST_CASES.INVALID, res);
        console.log({ res });
      },
      fail(err) {
        _updateApiResult('fail', TEST_CASES.INVALID, err);
        console.log({ err });
      }
    });
  },
  bindInput(event) {
    const { targetObj, targetProp, inputConfig } = event.currentTarget.dataset;
    const { value } = event.detail;
    const { type = 'text' } = inputConfig;
    // 根据输入框组件的类型声明转换值类型
    const transformedValue = this._getTransformedValue(value, type);
    // 更新目标对象的数据
    this.setData({
      [targetObj]: {
        ...this.data[targetObj],
        [targetProp]: transformedValue
      }
    });
  },
  showData() {
    ma.showModal({
      title: '数据',
      content: JSON.stringify(this.data, null, 4),
      cancelText: '取消',
      cancelColor: '#000000',
      confirmText: '确定'
    });
  },
  _getTransformedValue(value, type) {
    // 空字符串视为undefined
    if (value === '') {
      return undefined;
    }
    if (['number', 'digit'].includes(type)) {
      return Number(value);
    }
    return value;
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
