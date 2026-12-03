Page({
  data: {
    src: '',
    red: 'red'
  },
  takePhoto() {
    const ctx = ma.createCameraContext()
    ctx.takePhoto({
      quality: 'high',
      success: (res) => {
        this.setData({
          src: res.tempImagePath
        })
      }
    })
  },
  changeColor() {
    this.setData({
      red: 'yellow'
    })
  }
})
