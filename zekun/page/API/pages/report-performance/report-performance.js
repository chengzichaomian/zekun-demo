Page({
  data: {
    // 这里定义需要录入到对象的属性字段
    reportEvent: '默认事件',
    reportParams: {
      launchTime: '300',
      currentTime: new Date().toLocaleString(),
      remark: '无'
    },
    reportParamsInputs: [
      {
        label: '启动耗时(ms)', // 输入框标签提示
        prop: 'launchTime', // 属性名
        type: 'number' // 输入框类型
      },
      {
        label: '当前时间',
        prop: 'currentTime'
      },
      {
        label: '备注信息',
        prop: 'remark'
      }
    ]
  },
  showData() {
    ma.showModal({
      title: '数据',
      content: JSON.stringify(this.data.reportParams, null, 4),
      cancelText: '取消',
      cancelColor: '#000000',
      confirmText: '确定'
    });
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
  reportPerformance() {
    const { reportEvent, reportParams } = this.data;
    ma.reportPerformance({ reportEvent, reportParams });
  }
});
