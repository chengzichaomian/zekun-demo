Page({
  data: {},
  testDragEnd(e) {
    ma.showToast({
      title: '结束拖动',
      duration: 2000,
    });
  },
  testDrag(e) {
    ma.showToast({
      title: '当前进度：' + e.detail.value,
      duration: 2000,
    });
  },
  testDragStart(e) {
    ma.showToast({
      title: '开始拖动',
      duration: 2000,
    });
  },
  onLoad(options) {},
  onReady() {},
  onShow() {},
  onHide() {},
  onUnload() {},
});
