Page({
  data: {
    currentDialog: '',
    showOverlay: false,
  },
  showDialog(res) {
    this.setData({
      currentDialog: res.currentTarget.dataset['dialog-value'],
    });
  },
  testClose(res) {
    this.setData({
      currentDialog: '',
    });
    console.log(res, 111);
  },
  testConfirm(res) {
    this.setData({
      currentDialog: '',
    });
    console.log(res, 222);
  },
  testCancel(res) {
    this.setData({
      currentDialog: '',
    });
    console.log(res, 333);
  },
  onLoad(options) {},
  onReady() {},
  onShow() {},
  onHide() {},
  onUnload() {},
});
