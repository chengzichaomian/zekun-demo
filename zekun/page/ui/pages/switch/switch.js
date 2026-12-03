Page({
  data: {
    isChecked1: true,
    isChecked2: true,
    isChecked3: true,
    isChecked4: true,
    isChecked5: true,
    isChecked6: true,
    isChecked7: '起飞',
  },
  onChange(res) {
    if (res.currentTarget.dataset.isChecked === 'isChecked6') {
      ma.showModal({
        content: '是否切换开关',
        showCancel: true,
        title: '操作',
        success: (info) => {
          if (info.confirm) {
            this.setData({
              isChecked6: res.detail,
            });
          }
        },
      });
      return;
    }
    this.data[res.currentTarget.dataset.isChecked] = res.detail;
    this.setData(this.data);
    console.log('onChange');
  },
  testChange() {
    this.setData(this.data);
  },
  onLoad(options) {},
  onReady() {},
  onShow() {},
  onHide() {},
  onUnload() {},
});
