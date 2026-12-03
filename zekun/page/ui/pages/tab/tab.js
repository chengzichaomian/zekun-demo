Page({
  data: {},
  onScroll(res) {
    console.log(res);
  },
  onClick(res) {
    console.log(res);
  },
  onBeforeChange(event) {
    ma.showModal({
      cancelText: '取消切换',
      confirmText: '确认切换',
      content: '是否切换标签' + event.detail.name + '?',
      showCancel: true,
      title: '标签切换',
      success: (res) => {
        if (res.cancel) {
          event.detail.callback(false);
        } else {
          event.detail.callback(true);
        }
      },
    });
  },
  onLoad(options) {},
  onReady() {},
  onShow() {},
  onHide() {},
  onUnload() {},
});
