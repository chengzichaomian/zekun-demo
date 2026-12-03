Page({
  data: {
    toastTitle: null
  },
  popSuccess: function () {
    ma.showToast({
      title: 'success',
      duration: 20000,
      icon: 'success',
      success (res) {
        console.log(res.errMsg)
      },
      fail (err) {
        console.log(err)
      },
      complete () {
        console.log('showToast:complete');
      }
    })
  },
  popError: function () {
    ma.showToast({
      title: '失败',
      duration: 20000,
      icon: 'error',
      success (res) {
        console.log(res.errMsg)
      },
      fail (err) {
        console.log(err)
      },
      complete () {
        console.log('showToast:complete');
      }
    })
  },
  popLoading: function () {
    ma.showToast({
      title: '等待',
      duration: 20000,
      icon: 'loading',
      success (res) {
        console.log(res.errMsg)
      },
      fail (err) {
        console.log(err)
      },
      complete () {
        console.log('showToast:complete');
      }
    })
  },
  popOther: function () {
    ma.showToast({
      title: '无图标无图片，此时 title 文本最多可显示两行',
      icon: 'none',
      duration: 20000,
      success (res) {
        console.log(res.errMsg)
      },
      fail (err) {
        console.log(err)
      },
      complete () {
        console.log('showToast:complete');
      }
    })
  },
  popimage: function () {
    ma.showToast({
      title: '图片',
      image: '../../../../image/green_tri.png',
      duration: 20000,
      success (res) {
        console.log(res.errMsg)
      },
      fail (err) {
        console.log(err)
      },
      complete () {
        console.log('showToast:complete');
      }
    })
  },
  close () {
    ma.hideToast({
      success (res) {
        console.log(res.errMsg)
      },
      fail (res) {
        console.log(res)
      },
      complete () {
        console.log('hideToast:complete');
      }
    })
  },
  mask: function () {
    ma.showToast({
      title: '页面不可点击',
      duration: 20000,
      icon: 'loading',
      mask: true,
      success (res) {
        console.log(res.errMsg)
      },
      fail (err) {
        console.log(err)
      },
      complete () {
        console.log('showToast:complete');
      }
    })
  },
  popInput: function () {
    ma.showToast({
      title: this.data.toastTitle,
      duration: 20000,
      icon: 'success',
      success (res) {
        console.log(res.errMsg)
      },
      fail (err) {
        console.log(err)
      },
      complete () {
        console.log('showToast:complete');
      }
    })
  }
})