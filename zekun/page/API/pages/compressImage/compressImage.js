
Page({
  data: {
    src: '../../../../image/2ac8e99273bc079e40a8dc079ca11b1f.jpg',
    info: '',
    complete: '',
    filePath: ''
  },
  compressImage () {
    ma.compressImage({
      src: this.data.src,
      quality: 80,
      success: (res) => {
        console.log(res)
        this.setData({
          info: res.errMsg,
          filePath: this.format(res)
        })
      },
      fail: (res) => {
        console.log(res)
        this.setData({
          info: this.format(res)
        })
      },
      complete: (res) => {
        console.log(res)
        this.setData({
          complete: 'complete'
        })
      }
    })
  },
  compressImageFail () {
    ma.compressImage({
      quality: 80,
      fail: (res) => {
        console.log(res)
        this.setData({
          info: this.format(res)
        })
      },
      complete: (res) => {
        console.log(res)
        this.setData({
          complete: 'complete'
        })
      }
    })
  },
  format (obj) {
    return '{\n' +
      Object.keys(obj).map(function (key) { return '  ' + key + ': ' + obj[key] + ',' }).join('\n') + '\n' +
      '}'
  }
})


