Page({
  data: {
    systemInfo: {}
  },
  getSystemInfoSync: function () {
    try {
      const res = ma.getSystemInfoSync();

      setTimeout(() => {
        this.setData({
          systemInfo: res
        });
      }, 3000);
    } catch (e) {
      // Do something when catch error
    }
  }
});
