Page({
  isPublicNetChange (e) {
    this.data.isPublicNet = e.detail.value
  },
  openDocument () {
    let server = this.data.isPublicNet ? 'https://www.furukawa.co.jp/cn/product/catalogue/pdf/profile_c.pdf' : 'https://repo.example.com'
    ma.downloadFile({
      url: server,
      success (res) {
        console.log(res.errMsg);
        ma.openDocument({
          filePath: res.tempFilePath,
          success: function (res) {
            console.log(res.errMsg)
            ma.showToast({
              title: '成功',
              icon: 'success',
              duration: 1000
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

  },


})
