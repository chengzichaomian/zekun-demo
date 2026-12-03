Page({
  chooseContact: function () {
    ma.chooseContact({
      success(res) {
        console.log(res)
        ma.showToast({
          title: '成功',
          icon: 'success',
          duration: 2000
        })
      },
      fail(res) {
        console.log(res)
        ma.showModal({
          title: '提示',
          content: res.errMsg
        })
      }
    })
  }
})