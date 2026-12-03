
const sourceType = [['camera'], ['album'], ['camera', 'album'],[],['aa']]
const camera = [['front'], ['back'],[],['aa']]
Page({
  data: {
    tempUrl: "",
    imageList: [],
    sourceTypeIndex: 2,
    sourceType: ['拍摄', '相册', '拍摄或相册','空','非法'],

    cameraIndex: 1,
    camera: ['前置', '后置','空','非法'],

    info: '',
    complete: ''
  },
  sourceTypeChange (e) {
    this.setData({
      sourceTypeIndex: e.detail.value
    })
  },
  cameraChange (e) {
    this.setData({
      cameraIndex: e.detail.value
    })
  },
  chooseVideo () {
    const that = this
    ma.chooseVideo({
      sourceType: sourceType[this.data.sourceTypeIndex],
      camera: camera[this.data.cameraIndex].toString(),
      success (res) {
        console.log(res)
        that.setData({
          info: this.format(res),
          tempUrl: res.tempFilePath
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
  format (obj) {
    return '{\n' +
      Object.keys(obj).map(function (key) { return '  ' + key + ': ' + obj[key] + ',' }).join('\n') + '\n' +
      '}'
  }
})


