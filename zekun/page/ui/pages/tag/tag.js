Page({
  data: {
    isOpen: true,
  },
  onLoad(options) {},
  onReady() {},
  onShow() {},
  onHide() {},
  onUnload() {},
  onClose() {
    this.setData({
      isOpen: false,
    });
    ma.showModal({ content: '可关闭标签' });
  },
});
