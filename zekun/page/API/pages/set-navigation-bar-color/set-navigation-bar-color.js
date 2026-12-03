Page({

  data: {
    detail: '',
    frontColor: '',
    backgroundColor: ''
  },
  frontColorChange (e) {
    this.data.frontColor = e.detail.value
  },
  backgroundColorChange (e) {
    this.data.backgroundColor = e.detail.value
  },
  setNavigationBarColor: function (e) {
    console.log(e);
    const { frontColor, backgroundColor } = this.data
    const _this = this
    ma.setNavigationBarColor({
      frontColor,
      backgroundColor,
      animation: {
        duration: 3000,
        timingFunc: 'easeInOut'
      },
      success (res) {
        _this.setData({
          detail: JSON.stringify(res),
        })
        console.log(res);
        ma.showToast({
          title: '成功',
          icon: 'success',
          duration: 2000
        })
      },
      fail (err) {
        _this.setData({
          detail: JSON.stringify(err),
        })
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000
        })
      },
      complete () {
        console.log('setNavigationBarColor:complete');
      }
    })

  }
})