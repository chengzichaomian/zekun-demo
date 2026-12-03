let _this
let outData = {
  detail: '',
}
let test = function (params) {
  console.log(111, params)
  _this.setData({
    detail: JSON.stringify(params),
  })
}
let test2 = function (params) {
  console.log(222, params)
  _this.setData({
    detail: JSON.stringify(params),
  })
}
Page({
  data: outData,
  onLoad () {
    _this = this
  },
  startGyroscope: () => {
    ma.startGyroscope({
      success (res) {
        console.log(res);
        _this.setData({
          detail: 'startGyroscope:ok',
        })
      },
      fail (res) {
        console.log(res)
        ma.showToast({
          title: 'fail',
          icon: 'error',
          duration: 1000
        })
      }
    })
  },
  stopGyroscope: () => {
    ma.stopGyroscope({
      success (res) {
        console.log(res);
        _this.setData({
          detail: 'stopGyroscope:ok',
        })
      },
      fail (res) {
        console.log(res)
        ma.showToast({
          title: 'fail',
          icon: 'error',
          duration: 1000
        })
      }
    })
  },
  onGyroscopeChange: () => {
    ma.onGyroscopeChange(test)
    ma.onGyroscopeChange(test2)
  },
  offGyroscopeChange: function () {
    ma.offGyroscopeChange()
  }
})