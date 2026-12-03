var today = Date();
console.log(today);
var bf = new ArrayBuffer(10);
var arrText = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];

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
    const { key } = this.data;
    try {
      const val = ma.getStorageSync(key);

      this.setData({
        key,
        data: val,
      });
      ma.showModal({
        title: '读取数据成功',
        content: JSON.stringify(val),
      });
    } catch (err) {
      console.log(err);
      ma.showToast({
        title: '失败',
        icon: 'error',
        duration: 2000,
      });
    }
  },

  setStorage() {
    const { key, data } = this.data;

    try {
      ma.setStorageSync(key, data);
      ma.showModal({
        title: '存储数据成功',
      });
    } catch (err) {
      console.log(err);
      ma.showToast({
        title: '失败',
        icon: 'error',
        duration: 2000,
      });
    }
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
    //   const data = {"sites":[
    //     {"name":"Runoob", "url":"www.runoob.com"},
    //     {"name":"Google", "url":"www.google.com"},
    //     {"name":"Taobao", "url":"www.taobao.com"}
    // ]};
    try {
      ma.setStorageSync(key, data);
      ma.showModal({
        title: '存储对象{a:1,b:2}成功',
      });
    } catch (err) {
      console.log(err);
      ma.showToast({
        title: '失败',
        icon: 'error',
        duration: 2000,
      });
    }
  },
  setStorageWithObjArray() {
    const { key } = this.data;

    const data = {
      sites: [
        { name: 'Runoob', url: 'www.runoob.com' },
        { name: 'Google', url: 'www.google.com' },
        { name: 'Taobao', url: 'www.taobao.com' },
      ],
    };
    try {
      ma.setStorageSync(key, data);
      ma.showModal({
        title: '存储对象数据json成功',
      });
    } catch (err) {
      console.log(err);
      ma.showToast({
        title: '失败',
        icon: 'error',
        duration: 2000,
      });
    }
  },

  getStorageWithObj() {
    const { key } = this.data;
    try {
      const val = ma.getStorageSync(key);

      ma.showModal({
        title: '读取对象{a:1,b:2}成功',
        // content: `{a:${val.a}, b:${val.b}}`
        content: JSON.stringify(val),
      });
    } catch (err) {
      console.log(err);
      ma.showToast({
        title: '失败',
        icon: 'error',
        duration: 2000,
      });
    }
  },

  setStorageWithDate() {
    const { key } = this.data;
    const time = today;
    console.log(time);
    try {
      ma.setStorageSync(key, time);
      ma.showModal({
        title: '存储日期成功',
      });
    } catch (err) {
      console.log(err);
      ma.showToast({
        title: '失败',
        icon: 'error',
        duration: 2000,
      });
    }
  },

  getStorageWithDate() {
    const { key } = this.data;
    try {
      const val = ma.getStorageSync(key);

      ma.showModal({
        title: '读取date类型',
        content: val,
      });
    } catch (err) {
      console.log(err);
      ma.showToast({
        title: '失败',
        icon: 'error',
        duration: 2000,
      });
    }
  },

  setStorageWithAarryBuffer() {
    const { key } = this.data;
    try {
      ma.setStorageSync(key, bf);
      ma.showModal({
        title: '存储arraybuffer',
      });
    } catch (err) {
      console.log(err);
      ma.showToast({
        title: '失败',
        icon: 'error',
        duration: 2000,
      });
    }
  },
  getStorageWithAarryBuffer() {
    const { key } = this.data;
    try {
      const val = ma.getStorageSync(key);

      ma.showModal({
        title: '读取date类型',
        content: val,
      });
    } catch (err) {
      console.log(err);
      ma.showToast({
        title: '失败',
        icon: 'error',
        duration: 2000,
      });
    }
  },
});
