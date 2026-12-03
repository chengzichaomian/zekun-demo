Page({
  data: {
    imageSrc: '',
    base64Data: ''
  },

  chooseImage: function () {
    ma.chooseImage({
      count: 1,
      success: (res) => {
        const tempFileVirtualPaths = res.tempFileVirtualPaths;
        const fileVirtualPath = tempFileVirtualPaths[0];
        // 读取文件为ArrayBuffer
        const fs = ma.getFileSystemManager();
        fs.readFile({
          filePath: fileVirtualPath,
          success: (res) => {
            const arrayBuffer = res.data;
            console.log(arrayBuffer);
            // 将ArrayBuffer转换为Base64字符串
            const base64Data = ma.arrayBufferToBase64(arrayBuffer);
            console.log(base64Data);
            const completeBase64Url = 'data:image/jpeg;base64,' + base64Data;
            this.setData({
              imageSrc: completeBase64Url,
              base64Data: base64Data
            });
          },
          fail: () => {
            const tempFilePaths = res.tempFilePaths;
            const filePath = tempFilePaths[0];
            fs.readFile({
              filePath: filePath,
              success: (res) => {
                const arrayBuffer = res.data;
                console.log(arrayBuffer);
                // 将ArrayBuffer转换为Base64字符串
                const base64Data = ma.arrayBufferToBase64(arrayBuffer);
                console.log(base64Data);
                const completeBase64Url = 'data:image/jpeg;base64,' + base64Data;
                this.setData({
                  imageSrc: completeBase64Url,
                  base64Data: base64Data
                });
              },
              fail: (err) => {
                console.error('读取文件失败', err);
              }
            });
          }
        });
      },
      fail: (err) => {
        console.error('选择图片失败', err);
      }
    });
  },

  saveImage: function () {
    const base64Data = this.data.base64Data;
    if (!base64Data) {
      ma.showToast({
        title: '请选择图片',
        icon: 'none'
      });
      return;
    }
    // 将Base64字符串转换为ArrayBuffer
    const arrayBuffer = ma.base64ToArrayBuffer(base64Data);
    console.log(arrayBuffer)
    const fs = ma.getFileSystemManager();
    fs.writeFile({
      filePath: 'mafile://usr' + '/downloadedImage.jpg',
      data: arrayBuffer,
      success: (res) => {
        console.log(res)
        ma.showToast({
          title: '图片保存成功',
          icon: 'success'
        });
      },
      fail: (err) => {
        console.error('保存文件失败', err);
        ma.showToast({
          title: '保存失败',
          icon: 'fail'
        });
      }
    });
  }
});