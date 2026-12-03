Page({
  startPullDownRefresh: function () {
    ma.startPullDownRefresh({
      success (res) {
        console.log(res)
      },
      fail (err) {
        console.log(err);
      },
      complete () {
        console.log('startPullDownRefresh:complete');
      }
    })
  },
  stopPullDownRefresh: function () {
    ma.stopPullDownRefresh({
      success (res) {
        console.log(res)
      },
      fail (err) {
        console.log(err);
      },
      complete () {
        console.log('stopPullDownRefresh:complete');
      }
    })
  },
  onPullDownRefresh () {
    console.log('onPullDownRefresh 被触发')
  },
})