/**
 * 基本测试流程：表单录入api数据 -> 点击按钮调用api -> 执行状态、执行结果在界面上作为文本呈现
 * 
 * 0. yourTargetApiName 为占位符，实际使用时请自行修改（需同步修改js、maml文件中的相同变量名）
 * 1. data中的yourTargetApiNameDataInputs字段用于配置api的数据表单，输入的数据会保存在yourTargetApiNameData中，并在调用api时传入
 * 2. 点击界面上的按钮，触发对应的api调用事件，如 yourTargetApiName， 执行成功后会更新执行结果到界面
 */

const TEST_CASES = {
  VALID: 'VALID_PARAMS',
  EMPTY: 'EMPTY_PARAMS',
  INVALID: 'INVALID_PARAMS'
};

const API_STATUS = {
  NOT_EXECUTED: 'not-executed', // 未执行
  EXECUTING: 'executing', // 执行中
  SUCCESS: 'success', // 成功
  FAIL: 'fail', // 失败
}
Page({
  data: {
    // 用来展示api的执行结果
    apiTimeStamp: new Date().toLocaleDateString(),
    apiResult: '',
    // 这里定义需要录入到对象的属性字段默认值
    yourTargetApiNameData: {
      appId: ''
    },
    yourTargetApiNameDataInputs: [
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
        apiStatus: API_STATUS.NOT_EXECUTED
      })
    });
  },
  // api调用逻辑
  yourTargetApiName() {
    const apiName = 'yourTargetApiName'; // 当前调用的api名
    const { yourTargetApiNameData } = this.data; // api的参数数据
    console.log({ yourTargetApiNameData });
    const { _updateApiResult } = this;
    _updateApiResult(apiName, API_STATUS.EXECUTING);
    ma.yourTargetApiName({
      ...yourTargetApiNameData,
      success(res) {
        _updateApiResult(apiName, API_STATUS.SUCCESS,res);
        console.log({ res });
      },
      fail(err) {
        _updateApiResult(apiName, API_STATUS.FAIL, err);
        console.log({ err });
      }
    });
  },

  // 监听输入事件，更新到api参数数据
  _bindInput(event) {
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
  /**
   * 更新执行结果
   * @param {*} apiName api名称
   * @param {*} apiStatus api执行状态
   * @param {*} result api返回的数据
   */
  _updateApiResult(apiName, apiStatus, result) {
    this.setData({
      apiResult: this._formatData({
        apiName,
        apiStatus,
        result
      })
    });
  },
  // 获取时分秒文本
  _formatStringDate(date) {
    let data = date ? new Date(date) : new Date();
    let year = data.getFullYear();
    let month = data.getMonth() + 1;
    let day = data.getDate();
    let hour = data.getHours();
    let minute = data.getMinutes();
    let second = data.getSeconds();
    return year + '-' + month + '-' + day + ' ' + hour + ':' + minute + ':' + `${second > 9 ? second : '0' + second}`;
  }
});
