Page({
  data: {
    systemSetting: {}
  },
  getSystemSetting: function () {
    try {
      const res = ma.getSystemSetting();
      console.log(res);
      setTimeout(() => {
        this.setData({
          systemSetting: res
        });
      }, 1500);
    } catch (e) {
      // Do something when catch error
    }
  }
});