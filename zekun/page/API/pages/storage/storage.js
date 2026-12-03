Page({
  data: {
    key: '',
    data: '',
    dialog: {
      title: '',
      content: '',
      hidden: true,
    },
  },

  keyChange(e) {
    this.data.key = e.detail.value;
  },

  dataChange(e) {
    this.data.data = e.detail.value;
  },

  getStorage() {
    const { key, data } = this.data;
    let storageData;

    ma.getStorage({
      key: 'key',
      success(res) {
        storageData = res.data;
        this.setData({
          key,
          data: storageData,
        });
        ma.showModal({
          title: '读取数据成功',
          content: JSON.stringify(storageData),
        });
      },
      fail(err) {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000,
        });
      },
    });
  },

  setStorage() {
    const { key, data } = this.data;
    ma.setStorage({
      key: 'key',
      data,
      success: (res) => {
        console.log(res.errMsg);
        this.setData({
          key,
          data,
        });
        ma.showModal({
          title: '存储数据成功',
        });
      },
      fail: (err) => {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000,
        });
      },
    });
  },

  getStorageWithEncryption() {
    const { key, data } = this.data;
    let storageData;

    ma.getStorage({
      key,
      encrypt: true,
      success(res) {
        storageData = res.data;
        this.setData({
          key,
          data: storageData,
        });
        ma.showModal({
          title: '读取数据成功',
          content: JSON.stringify(storageData),
        });
      },
      fail(err) {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000,
        });
      },
    });
  },

  setStorageWithEncryption() {
    const { key, data } = this.data;
    ma.setStorage({
      key,
      data,
      encrypt: true,
      success: (res) => {
        console.log(res.errMsg);
        this.setData({
          key,
          data,
        });
        ma.showModal({
          title: '存储数据成功',
        });
      },
      fail: (err) => {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000,
        });
      },
    });
  },

  getStorageInfo() {
    ma.getStorageInfo({
      success: (res) => {
        console.log(res.keys);
        console.log(res.currentSize);
        console.log(res.limitSize);
        ma.showModal({
          title: '获取信息成功',
          content: JSON.stringify(res),
        });
      },
      fail(err) {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000,
        });
      },
    });
  },

  removeStorage() {
    const { key } = this.data;
    ma.removeStorage({
      key,
      success: (res) => {
        console.log(res.errMsg);
        this.setData({
          key: '',
          data: '',
        });
        ma.showModal({
          title: '移除数据成功',
        });
      },
      fail(err) {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000,
        });
      },
    });
  },

  clearStorage() {
    ma.clearStorage({
      success: (res) => {
        console.log(res.errMsg);
        this.setData({
          key: '',
          data: '',
        });
        ma.showModal({
          title: '清除数据成功',
        });
      },
      fail(err) {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000,
        });
      },
    });
  },

  setStorageWithObj() {
    const { key } = this.data;
    const data = { a: 1, b: 2 };
    ma.setStorage({
      key,
      data,
      success: (res) => {
        console.log(res.errMsg);
        ma.showModal({
          title: '存储对象{a:1,b:2}成功',
        });
      },
      fail: (err) => {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000,
        });
      },
    });
  },

  getStorageWithObj() {
    const { key } = this.data;
    let storageData;
    ma.getStorage({
      key,
      success(res) {
        storageData = res.data;
        ma.showModal({
          title: '读取对象{a:1,b:2}成功',
          content: `{a:${storageData.a}, b:${storageData.b}}`,
        });
      },
      fail(err) {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000,
        });
      },
    });
  },

  // 存储包含空值的对象
  setStorageWithObjNull() {
    const { key } = this.data;
    const data = { a: 1, b: null };
    ma.setStorage({
      key,
      data,
      success: (res) => {
        console.log(res.errMsg);
        ma.showModal({
          title: '存储对象{a:1,b:null}成功',
        });
      },
      fail: (err) => {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000,
        });
      },
    });
  },

  getStorageWithObjNull() {
    const { key } = this.data;
    let storageData;
    ma.getStorage({
      key,
      success(res) {
        storageData = res.data;
        ma.showModal({
          title: '读取对象{a:1,b:null}成功',
          content: `{a:${storageData.a}, b:${storageData.b}}`,
        });
      },
      fail(err) {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000,
        });
      },
    });
  },
});
