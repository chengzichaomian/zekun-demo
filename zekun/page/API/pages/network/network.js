let _this
let outData = {
  hasLocation: false,
  detail: '',
  detail2: ''
}
let test = function (params) {
  console.log(111, params)
  _this.setData({
    detail: _this.data.detail + '\r\n' + JSON.stringify(params.networkType),
  })
}
let test2 = function (params) {
  console.log(222, params)
  _this.setData({
    detail2: _this.data.detail + '\r\n' + JSON.stringify(params.networkType),
  })
}
Page({
  data: outData,
  onLoad () {
    _this = this
  },
  onNetworkStatusChange: () => {
    _this.setData({
      detail: _this.data.detail + '\r\n' + "注册监听test、test2",
    })
    ma.onNetworkStatusChange(test)
    ma.onNetworkStatusChange(test2)
  },
  offNetworkStatusChange: function () {
    _this.setData({
      detail: _this.data.detail + '\r\n' + "取消注册监听test、test2",
    })
    ma.offNetworkStatusChange()
  }
})