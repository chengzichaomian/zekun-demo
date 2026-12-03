Page({
  data: {
    result: '',
    complete: ''
  },
  scanCode: function () {
    ma.scanCode({
      success: (res) => {
        console.log(res)
        this.setData({
          result: res.result
        })
      },
      fail(res) {
        console.log(res)
        this.setData({
          result: res.errMsg
        })
      },
      complete(res) {
        console.log(res)
        this.setData({
          complete: 'complete'
        })
      },
    })
  }
})