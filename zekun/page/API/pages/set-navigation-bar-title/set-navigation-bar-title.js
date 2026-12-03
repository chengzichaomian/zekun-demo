Page({
  setNavigationBarTitle: function (e) {
    const title = e.detail.value.title
    ma.setNavigationBarTitle({
      title,
      success (res) {
        console.log(res.errMsg);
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
        console.log('setNavigationBarTitle:complete');
      }
    })

  },
  setNavigationBarTitleFail () {
    ma.setNavigationBarTitle({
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