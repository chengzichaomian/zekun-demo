Page({
  data: {
    logLevel: 'info',
    logLevels: [
      { value: 'info', name: 'info', checked: 'true' },
      { value: 'debug', name: 'debug' },
      { value: 'error', name: 'error' }
    ],
    logDataTypes: [
      { value: 'object', name: '对象', checked: 'true' },
      { value: 'string', name: '字符串' }
    ],
    logType: 'object',
    logStr: '这是默认日志内容',
    logObj: {
      data: '1024',
      currentTime: new Date().toLocaleString(),
      remark: '无'
    },
    // 这里定义需要录入到对象的属性字段
    logObjInputs: [
      {
        label: '数据值', // 输入框标签提示
        prop: 'data' // 属性名
      },
      {
        label: '当前时间',
        prop: 'currentTime'
      },
      {
        label: '备注',
        prop: 'remark'
      }
    ]
  },
  bindInput(event) {
    const { targetObj, targetProp } = event.currentTarget.dataset;
    const { value } = event.detail;
    this.setData({
      [targetObj]: {
        ...this.data[targetObj],
        [targetProp]: value
      }
    });
  },
  radioChange: function (event) {
    this.setData({
      [event.currentTarget.dataset.targetProp]: event.detail.value
    });
  },
  showData() {
    const { logType, logStr, logObj } = this.data;
    const data = logType === 'object' ? logObj : logStr;
    ma.showModal({
      title: '数据',
      content: JSON.stringify(data, null, 4),
      cancelText: '取消',
      cancelColor: '#000000',
      confirmText: '确定'
    });
  },
  reportLog() {
    const { logLevel: level, logType, logStr, logObj } = this.data;
    const log = logType === 'object' ? logObj : logStr;
    ma.reportLog({ level, log });
  },
  reportInvalidLog() {
    // 构建不可序列化的循环对象
    let obj = {};
    obj.a = { b: obj };
    let level = 'info';
    let log = obj;
    ma.reportLog({ level, log });
  },
  submitReport() {
    ma.submitReport({
      success(res) {
        console.log({ res });
      },
      fail(err) {
        console.log({ err });
      }
    });
  }
});
