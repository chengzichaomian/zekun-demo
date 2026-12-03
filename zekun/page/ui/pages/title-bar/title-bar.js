Page({
  data: {
    testBorder: false,
  },
  clickLeft() {
    ma.showToast({
      title: '左侧点击',
      duration: 1000,
    });
  },
  clickRight() {
    ma.showToast({
      title: '右侧点击',
      duration: 1000,
    });
  },
  onLoad(options) {},
  onReady() {},
  onShow() {},
  onHide() {},
  onUnload() {},
});
