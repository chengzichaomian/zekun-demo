Page({
  data: {
    active: 0,
    active2: 1,
    steps: [
      {
        text: '步骤一',
        desc: '描述信息',
      },
      {
        text: '步骤二',
        desc: '描述信息',
      },
      {
        text: '步骤三',
        desc: '描述信息',
      },
      {
        text: '步骤四',
        desc: '描述信息',
      },
    ],
  },
  next() {
    this.setData({
      active: (this.data.active + 1) % this.data.steps.length,
    });
  },
  testStep(res) {
    console.log(res);
  },
  onLoad(options) {},
  onReady() {},
  onShow() {},
  onHide() {},
  onUnload() {},
});
