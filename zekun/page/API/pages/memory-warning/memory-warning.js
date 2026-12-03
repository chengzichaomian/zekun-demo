let _this
let outData = {
  detail: '',
}
let test = function (params) {
  console.log(111, params)
  _this.setData({
    detail: _this.data.detail + '\r\n' + "receive memory warning test",
  })
}
let test2 = function (params) {
  console.log(222, params)
  _this.setData({
    detail: _this.data.detail + '\r\n' + "receive memory warning test2",
  })
}
Page({
  data: outData,
  onLoad () {
    _this = this
  },
  onMemoryWarning: () => {
    _this.setData({
      detail: _this.data.detail + '\r\n' + "注册监听test、test2",
    })
    ma.onMemoryWarning(test)
    ma.onMemoryWarning(test2)
  },
  offMemoryWarning: function () {
    _this.setData({
      detail: _this.data.detail + '\r\n' + "取消注册监听test",
    })
    ma.offMemoryWarning(test)
  },
  offAll: function () {
    _this.setData({
      detail: _this.data.detail + '\r\n' + "取消注册监听test、test2",
    })
    ma.offMemoryWarning()
  },
  simulateMemoryWarning: function () {
    _this.setData({
      detail: _this.data.detail + '\r\n' + "模拟器内存告警IOS",
    })
    ma.simulateMemoryWarning()
  }
})