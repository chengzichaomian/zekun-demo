Page({
  data: {
    disabled: true
  },
  bindInput (e) {
    this.inputValue = e.detail.value

    if (this.inputValue.length > 0) {
      this.setData({
        disabled: false
      })
    } else {
      this.setData({
        disabled: true
      })
    }
  },
  makePhoneCall () {
    ma.makePhoneCall({
      phoneNumber: this.inputValue,
      success (res) {
        console.log(res)
        ma.showToast({
          title: '成功',
          icon: 'success',
          duration: 2000
        })
      },
      fail (err) {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000
        })
      },
      complete () {
        console.log('makePhoneCall:complete');
      }
    })

  },
  makePhoneCallFail () {
    ma.makePhoneCall({
      fail (err) {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000
        })
      },
    })
  }
})
