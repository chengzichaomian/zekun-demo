
const sourceType = [['camera'], ['album'], ['camera', 'album']]
const sizeType = [['compressed'], ['original'], ['compressed', 'original']]
Page({
  data: {
    imageList: [],
    sourceTypeIndex: 2,
    sourceType: ['拍照', '相册', '拍照或相册'],

    sizeTypeIndex: 2,
    sizeType: ['压缩', '原图', '压缩或原图'],

    countIndex: 8,
    count: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    src: './image/2ac8e99273bc079e40a8dc079ca11b1f.jpg',
    info: '',
    complete: ''
  },
  sourceTypeChange (e) {
    this.setData({
      sourceTypeIndex: e.detail.value
    })
  },
  sizeTypeChange (e) {
    this.setData({
      sizeTypeIndex: e.detail.value
    })
  },
  countChange (e) {
    this.setData({
      countIndex: e.detail.value
    })
  },
  chooseImage () {
    const that = this
    ma.chooseImage({
      sourceType: sourceType[this.data.sourceTypeIndex],
      sizeType: sizeType[this.data.sizeTypeIndex],
      count: this.data.count[this.data.countIndex],
      success (res) {
        console.log(res)
        that.setData({
          imageList: res.tempFilePaths,
          info: this.format(res.tempFilePaths),
          maInfo: this.format(res.tempFileVirtualPaths)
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
  previewImage (e) {
    const current = e.target.dataset.src

    ma.previewImage({
      current,
      urls: this.data.imageList,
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
        console.log('complete')
        this.setData({
          complete: 'complete'
        })
      }
    })
  },
  previewImage2 () {
    const current = "http://c.hiphotos.baidu.com/image/pic/item/30adcbef76094b36de8a2fe5a1cc7cd98d109d99.jpg"
    const list = [
      "http://e.hiphotos.baidu.com/image/pic/item/a1ec08fa513d2697e542494057fbb2fb4316d81e.jpg",
      "http://c.hiphotos.baidu.com/image/pic/item/30adcbef76094b36de8a2fe5a1cc7cd98d109d99.jpg",
      "http://www.baidu.com/img/bdlogo.png",
      "http://rongcloud-web.qiniudn.com/docs_demo_rongcloud_logo.png"
    ]

    ma.previewImage({
      current,
      urls: list,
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
        console.log('complete')
        this.setData({
          complete: 'complete'
        })
      }
    })
  },
  previewImageFail () {
    ma.previewImage({
      fail: (res) => {
        console.log(res)
        this.setData({
          info: this.format(res)
        })
      },
      complete: (res) => {
        console.log('complete')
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
  },
  saveImage () {
    ma.saveImageToPhotosAlbum({
      filePath: this.data.imageList[0],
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
  }
})


