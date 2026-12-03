Page({
  data: {
    typeIndex: 0,
    type: ['heavy', 'medium', 'light'],
    result: ''
  },
  typeChange(e) {
    this.setData({
      typeIndex: e.detail.value
    })
  },
  vibrateShort() {
    ma.vibrateShort({
      type: this.data.type[this.data.typeIndex],
      success(res) {
        console.log(res)
        this.setData({
          result: res.errMsg
        })
      },
      fail(err) {
        console.error(err)
      },
      complete() {
        console.log('completed')
      }
    })
  },

  vibrateLong() {
    ma.vibrateLong({
      success(res) {
        console.log(res)
        this.setData({
          result: res.errMsg
        })
      },
      fail(err) {
        console.error(err)
      },
      complete() {
        console.log('completed')
      }
    })
  }
})