function showSuccessModal(res) {
  ma.showModal({
    title: 'Success',
    content: res.errMsg
  });
}

function showFailModal(res) {
  ma.showModal({
    title: 'Fail',
    content: res.errMsg
  });
}

Page({
  onLoad() {
    ma.showModal({
      title: 'ma.env.USER_DATA_PATH',
      content: `${ma.env.USER_DATA_PATH}`,
    });
    this.fileManager = ma.getFileSystemManager();
  },

  data: {
    operations: [
      { value: 'writeFile_readFile', name: '读写文件', checked: 'true' },
      { value: 'copyFile_moveFile', name: '复制/移动文件' },
      { value: 'readdir_mkdir_exists_unlink', name: '读/创建目录/是否存在/删除文件' },
    ],
    // writeFile_readFile
    writeType: 'String',
    stringData: '',
    encoding: '',
    downloadUrl: '',
    filePath: '',
    position: '',
    length: '',
    readData: '',
    // copyFile_moveFile
    srcPath: '',
    destPath: '',
    // readdir_mkdir_exists_unlink
    targetPath: '',
    recursive: false,
    opreationResult: ''
  },

  // ================================ writeFile_readFile ================================
  operationRadioChange(e) {
    let operations = this.data.operations
    for (let i = 0, len = operations.length; i < len; ++i) {
      operations[i].checked = operations[i].value == e.detail.value
    }
    this.setData({
      operations
    })
  },

  stringDataChange(e) {
    this.setData({
      stringData: e.detail.value
    })
  },

  filePathChange(e) {
    this.setData({
      filePath: e.detail.value
    })
  },

  writeTyepRadioChange(e) {
    this.setData({
      writeType: e.detail.value
    })
    console.log(this.data.writeType);
  },

  async writeFile() {
    console.log(ma.env.USER_DATA_PATH);

    const filePath = this.data.filePath;
    const encoding = this.data.encoding;

    let data = '';
    if (this.data.writeType === 'String') {
      data = this.data.stringData;
    } else {
      let response = await fetch(this.data.downloadUrl);
      let blob = await response.blob();
      data = await blob.arrayBuffer();
    }
    console.log(`filePath: ${filePath}, encoding: ${encoding}`);

    this.fileManager.writeFile({
      filePath,
      encoding,
      data,
      success(res) {
        console.log(res);
        showSuccessModal(res);
      },
      fail(res) {
        console.log(res);
        showFailModal(res);
      }
    });
  },

  readFile() {
    console.log(ma.env.USER_DATA_PATH);
    const params = {
      filePath: this.data.filePath,
      encoding: this.data.encoding,
      success(res) {
        console.log(res);
        showSuccessModal(res);
        let readData = res.data;
        if (typeof readData !== 'string') {
          let dataView = new DataView(readData);
          let list = [];
          for (let i = 0; i < 100 && i < dataView.byteLength; i++) {
            list.push(dataView.getUint8(i))
          }
          readData = list.length < dataView.byteLength ? list.join() + ', ...' : list.join();
        }
        this.setData({
          readData
        });
      },
      fail(res) {
        console.log(res)
        showFailModal(res);
      }
    };
    if (this.data.position) {
      params.position = Number(this.data.position);
    }
    if (this.data.length) {
      params.length = Number(this.data.length);
    }
    console.log(params);
    this.fileManager.readFile(params);
  },


  // ================================ copyFile_moveFile ================================
  srcPathChange(e) {
    this.setData({
      srcPath: e.detail.value
    })
  },

  destPathChange(e) {
    this.setData({
      destPath: e.detail.value
    })
  },

  copyOrMoveFile(e) {
    const type = e.currentTarget.dataset.optype;
    const params = {
      srcPath: this.data.srcPath,
      destPath: this.data.destPath,
      success(res) {
        console.log(res);
        showSuccessModal(res);
      },
      fail(res) {
        console.log(res);
        showFailModal(res);
      }
    };

    if (type === 'copy') {
      this.fileManager.copyFile(params);
    } else if (type === 'move') {
      this.fileManager.moveFile(params);
    } else { }
  },


  // ================================ readdir_mkdir_exists_unlink ================================
  targetPathChange(e) {
    this.setData({
      targetPath: e.detail.value
    })
  },

  recursiveChange(e) {
    this.setData({
      recursive: e.detail.value.includes('recursive')
    })
  },

  lastOperation(e) {
    const type = e.currentTarget.dataset.optype;
    console.log(this.data.recursive);
    const params = {
      path: this.data.targetPath,
      dirPath: this.data.targetPath,
      filePath: this.data.targetPath,
      recursive: this.data.recursive,
      success(res) {
        console.log(res);
        showSuccessModal(res);
        this.setData({
          opreationResult: JSON.stringify(res)
        });
      },
      fail(res) {
        console.log(res);
        showFailModal(res);
      }
    };

    if (type === 'readdir') {
      this.fileManager.readdir(params);
    } else if (type === 'mkdir') {
      this.fileManager.mkdir(params);
    } else if (type === 'exists') {
      this.fileManager.exists(params);
    } else if (type === 'unlink') {
      this.fileManager.unlink(params);
    } else { }
  },
})
