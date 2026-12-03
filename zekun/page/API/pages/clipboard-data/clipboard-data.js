Page({
  data: {
    value: 'edit and copy me',
    pasted: '',
  },

  valueChanged(e) {
    this.setData({
      value: e.detail.value
    })
  },

  copy() {
    ma.setClipboardData({
      data: this.data.value,
      success(res) {
        console.log(res)
        ma.showToast({
          title: '复制成功',
          icon: 'success',
          duration: 1000
        })
      }
    })
  },

  paste() {
    ma.getClipboardData({
      success(res) {
        console.log(res)
        this.setData({
          pasted: res.data
        })
        ma.showToast({
          title: '粘贴成功',
          icon: 'success',
          duration: 1000
        })
      }
    })
  }
});