Page({
  submit: function (e) {
    console.log('form发生了submit事件，携带数据为：', e.detail.value)
  },
  reset: function () {
    console.log('form发生了reset事件')
  }
})
