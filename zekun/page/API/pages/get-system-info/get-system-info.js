Page({
  data: {
    systemInfo: {}
  },
  getSystemInfo: function () {
    ma.getSystemInfo({
      success: (res)=> {
        this.setData({
          systemInfo: res
        })
      }
    })
  }
})
