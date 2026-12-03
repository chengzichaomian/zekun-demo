Page({
  mixins: [require('../../../mixins/api-proxy'), require('../../../mixins/form')],
  data: {
    apiResult: {}, // api执行结果
    targetApiNames: ['tradePay'], // 需要代理的目标api名称列表

    // 表单数据
    formData: {
      tradeNO: undefined,
      orderStr: undefined,
      sign: undefined
    },
    // 表单字段
    formFields: [
      {
        prop: 'tradeNO', // 属性名
        label: 'tradeNO', // 输入框标签提示
        type: 'text', // 输入框类型
        placeholder: '订单 ID'
      },
      {
        prop: 'orderStr', // 属性名
        label: 'orderStr', // 输入框标签提示
        type: 'text', // 输入框类型
        placeholder: '订单详情'
      },
      {
        prop: 'sign', // 属性名
        label: 'sign', // 输入框标签提示
        type: 'text', // 输入框类型
        placeholder: '订单详情签名'
      }
    ]
  },
  tradePay() {
    const formData = this.data.formData;
    ma.tradePay({
      ...formData
    });
    console.log('表单数据', formData);
  }
});
