Page({
  data: {
    src: '../../../../image/2ac8e99273bc079e40a8dc079ca11b1f.jpg',
    netSrc: 'https://assets.example.com/media',
    info: '',
    complete: ''
  },
  getImageInfo() {
    ma.getImageInfo({
      src: this.data.src,
      success: (res) => {
        console.log(res)
        this.setData({
          info: this.format(res)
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
  getImageInfo2() {
    ma.getImageInfo({
      src: this.data.netSrc,
      success: (res) => {
        console.log(res)
        this.setData({
          info: this.format(res)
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
  getImageInfoFail() {
    ma.getImageInfo({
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
  format(obj) {
    return (
      '{\n' +
      Object.keys(obj)
        .map(function (key) {
          return '  ' + key + ': ' + obj[key] + ','
        })
        .join('\n') +
      '\n' +
      '}'
    )
  }
})
