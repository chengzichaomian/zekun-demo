Page({
  data: {

  },

  getBatteryInfo () {
    ma.getBatteryInfo({
      success (res) {
        const msg = res.isCharging ? '充电中' : '使用电池中';
        this.setData({
          level: res.level,
          isCharging: msg,
        })
      },
      fail (err) {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000
        })
      }
    })
  }
})