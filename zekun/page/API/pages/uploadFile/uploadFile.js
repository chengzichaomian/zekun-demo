const url = 'https://assets.example.com/upload';

Page({
  data: {
    info: '',
  },
  format(obj) {
    return JSON.stringify(obj);
  },

  uploadFileList: function () {
    ma.chooseImage({
      success(res) {
        const files = res.tempFilePaths.map((filePath, index) => ({
          name: `file${index}`,
          path: filePath,
        }));
        ma.uploadFile({
          url,
          filePath: res.tempFilePaths[0],
          name: 'file',
          files,
          timeout: 0,
          success(res) {
            console.log(res);
            this.setData({
              info: this.format(res),
            });
          },
        });
      },
    });
  },

  popuploadFile: function () {
    ma.chooseImage({
      success(res) {
        const tempFilePaths = res.tempFilePaths;
        ma.uploadFile({
          url,
          filePath: tempFilePaths[0],
          name: 'file',
          timeout: 0,
          success(res) {
            console.log(res);
            this.setData({
              info: this.format(res),
            });
          },
          fail(res) {
            console.log(res);
            this.setData({
              info: this.format(res),
            });
          },
        });
      },
    });
  },
  uploadFile: function () {
    ma.chooseImage({
      success(res) {
        const tempFilePaths = res.tempFilePaths;
        ma.uploadFile({
          url,
          filePath: tempFilePaths[0],
          name: '',
          success: (res) => {
            console.log(res);
            this.setData({
              info: this.format(res),
            });
          },
          fail: (res) => {
            console.log(res);
            this.setData({
              info: this.format(res),
            });
          },
        });
      },
    });
  },
  uploadFile2: function () {
    ma.chooseImage({
      success(res) {
        const tempFilePaths = res.tempFilePaths;
        ma.uploadFile({
          url: '',
          filePath: tempFilePaths[0],
          name: 'file',
          success: (res) => {
            console.log(res);
            this.setData({
              info: this.format(res),
            });
          },
          fail: (res) => {
            console.log(res);
            this.setData({
              info: this.format(res),
            });
          },
        });
      },
    });
  },
  uploadFile3: function () {
    ma.uploadFile({
      url,
      filePath: '',
      name: 'file',
      success: (res) => {
        console.log(res);
        this.setData({
          info: this.format(res),
        });
      },
      fail: (res) => {
        console.log(res);
        this.setData({
          info: this.format(res),
        });
      },
    });
  },
});
