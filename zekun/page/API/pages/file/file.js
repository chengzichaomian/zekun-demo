Page({

  onLoad () {
    ma.getStorage({
      key: 'savedFilePath',
      success (res) {
        let path = res.data
        if (path) {
          ma.getSavedFileInfo({
            filePath: path,
            success (res) {
              this.setData({
                filePath: path,
                savedFilePath: path
              })
            },
            fail (res) {
              console.log(res)
              ma.showToast({
                title: '资源不存在',
                icon: 'error',
                duration: 4000
              })
            }
          })
        }
      }
    })
  },
  data: {
    detail: '',
    filePath: '',
    tempFilePath: '',
    savedFilePath: ''
  },
  chooseImage () {
    ma.chooseImage({
      count: 1,
      success (res) {
        console.log(res);
        this.setData({
          tempFilePath: res.tempFilePaths[0]
        })
      }
    })
  },
  saveFile () {
    ma.saveFile({
      tempFilePath: this.data.tempFilePath,
      success (res) {
        console.log(res);
        this.setData({
          filePath: res.savedFilePath,
          tempFilePath: '',
          savedFilePath: res.savedFilePath
        })
        ma.setStorage({
          key: 'savedFilePath',
          data: res.savedFilePath
        })
        ma.showModal({
          title: '保存成功',
          content: '下次进入应用时，此文件仍可用'
        })
      },
      fail () {
        ma.showModal({
          title: '保存失败',
          content: '应该是有 bug 吧'
        })
      }
    })

  },
  clear () {
    ma.removeStorage({ key: 'savedFilePath' })
    this.setData({
      tempFilePath: '',
      savedFilePath: ''
    })

  },
  getFileInfo () {
    let path = this.data.tempFilePath ? this.data.tempFilePath : this.data.savedFilePath
    ma.getFileInfo({
      filePath: path,
      digestAlgorithm: 'sha1',
      success (res) {
        console.log(res.errMsg);
        ma.showToast({
          title: '获取成功',
          icon: 'success',
          duration: 4000
        })
        this.setData({
          detail: `
                    size:${res.size}
                    digest:${res.digest}
                    `
        })
      },
      fail (res) {
        console.log(res)
        ma.showToast({
          title: '获取失败',
          icon: 'error',
          duration: 4000
        })
      }
    })
  },
  getSavedFileInfo () {
    ma.getSavedFileInfo({
      filePath: this.data.savedFilePath,
      success (res) {
        console.log(res);
        ma.showToast({
          title: '获取成功',
          icon: 'success',
          duration: 4000
        })
        this.setData({
          detail: `
                    size:${res.size}
                    createTime:${res.createTime}
                    `
        })
      },
      fail (res) {
        console.log(res)
        ma.showToast({
          title: '获取失败',
          icon: 'error',
          duration: 4000
        })
      }
    })
  },
  getSavedFileList () {
    ma.getSavedFileList({
      success (res) {
        ma.showToast({
          title: '获取成功',
          icon: 'success',
          duration: 4000
        })
        this.setData({
          detail: `fileList:${JSON.stringify(res.fileList)}`
        })
      },
      fail (res) {
        console.log(res)
        ma.showToast({
          title: '获取失败',
          icon: 'error',
          duration: 4000
        })
      }
    })
  },
  removeSavedFile () {
    ma.removeSavedFile({
      filePath: this.data.filePath,
      success () {
        ma.removeStorage({ key: 'savedFilePath' })
        ma.showToast({
          title: '删除成功',
          icon: 'success',
          duration: 4000
        })
        this.setData({
          filePath: '',
          tempFilePath: '',
          savedFilePath: ''
        })
      },
      fail (res) {
        console.log(res)
        ma.showToast({
          title: '文件不存在',
          icon: 'error',
          duration: 4000
        })
      }
    })
  }

})
