Page({

  data: {
    screenBrightness: 0
  },

  onLoad () {
    this._updateScreenBrightness()
  },

  changeBrightness (e) {
    const value = Number.parseFloat(
      (e.detail.value).toFixed(1)
    )
    this.setData({
      screenBrightness: Number.parseFloat(
        e.detail.value.toFixed(1)
      )
    })
    ma.setScreenBrightness({
      value,
      success (res) {
        console.log(res);
      }
      ,
      fail (err) {
        console.log(err);
      },
      complete () {
        console.log('setScreenBrightness:complete');
      }
    })
  },
  setKeepScreenOn () {
    ma.setKeepScreenOn({
      keepScreenOn: true,
      success (res) {
        {
          console.log(res)
          ma.showToast({
            title: '成功',
            icon: 'success',
            duration: 2000
          })

        }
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
        console.log('setKeepScreenOn:complete');
      }
    })
  },

  _updateScreenBrightness () {
    ma.getScreenBrightness({
      success: (res) => {
        console.log(res);
        this.setData({
          screenBrightness: Number.parseFloat(
            res.value.toFixed(1)
          )
        })
      },
      fail (err) {
        console.error(err)
      },
      complete () {
        console.log('getScreenBrightness:complete');
      }
    })
  }
})
