Page({
  data: {
    menuButtonPosInfo: {}
  },
  getMenuButtonPosInfo: function () {
    let that = this
    ma.getMenuButtonBoundingClientRect({
      success: function (res) {
        that.setData({
          menuButtonPosInfo: res
        })
      },
      fail (err) {
        console.log(err);
      },
      complete () {
        console.log('getMenuButtonBoundingClientRect:complete');
      }
    })
  }
})
