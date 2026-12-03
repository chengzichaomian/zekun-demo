Page({

  data: {
    detail: '',
    textStyle: '',
    backgroundColor: ''
  },

  textStyleChange (e) {
    this.data.textStyle = e.detail.value
  },

  backgroundColorChange (e) {
    this.data.backgroundColor = e.detail.value
  },

  setBackgroundTextStyle () {
    const { textStyle } = this.data
    const _this = this
    ma.setBackgroundTextStyle({
      textStyle,
      success (res) {
        _this.setData({
          detail: JSON.stringify(res),
        })
        console.log(res);
        ma.showToast({
          title: '成功',
          icon: 'success',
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
        console.log('setBackgroundTextStyle:complete');
      }
    })
  },

  setBackgroundColor () {
    const { backgroundColor } = this.data
    const _this = this
    ma.setBackgroundColor({
      backgroundColor,
      success (res) {
        _this.setData({
          detail: JSON.stringify(res),
        })
        console.log(res);
        ma.showToast({
          title: '成功',
          icon: 'success',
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
        console.log('setBackgroundColor:complete');
      }
    })
  },
  dropDown () {
    ma.startPullDownRefresh()
    setTimeout(function () { ma.stopPullDownRefresh() }, 1000);
  }

})
