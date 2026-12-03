Page({
  data: {
    container: null,
  },
  onScroll(res) {
    console.log(res);
  },
  onLoad(options) {},
  onReady() {
    this.setData({
      container: () => ma.createSelectorQuery().select('#container'),
    });
  },
  onShow() {},
  onHide() {},
  onUnload() {},
});
