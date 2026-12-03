
Page({
  data: {
    percent: 80
  },
  activeend: function () {
    ma.showToast({
      title: '动画完成',
      duration:3000,
      icon: 'success',
      success(res) {
        console.log(res.msg)
      },
      fail(res) {
        console.log(res.msg)
      }
    })
  },
  bindtap() {
    this.setData({
      percent: 90
    })
  }
})
