Page({
  data: {
    stepVal1: 1,
    isInt: false,
  },
  changeValue(val) {
    console.log(val);
    ma.showToast({
      title: '2秒后更新',
      duration: 2000,
      success: (res) => {
        setTimeout(() => {
          this.setData({
            stepVal1: val.detail,
          });
        }, 2000);
      },
    });
  },
  onLoad(options) {},
  onReady() {},
  onShow() {},
  onHide() {},
  onUnload() {},
});
